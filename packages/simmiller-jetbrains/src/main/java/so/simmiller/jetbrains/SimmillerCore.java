package so.simmiller.jetbrains;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Pattern;

final class SimmillerCore {
    private static final Pattern ERROR = Pattern.compile(
        "\\b(error|exception|failed|failure|fatal|panic|traceback|timeout|refused|denied)\\b",
        Pattern.CASE_INSENSITIVE
    );

    enum Level {
        CONSERVATIVE(0.55),
        BALANCED(0.35),
        AGGRESSIVE(0.22);

        final double keepRatio;

        Level(double keepRatio) {
            this.keepRatio = keepRatio;
        }
    }

    record Result(
        String output,
        boolean passedThrough,
        int inputTokens,
        int outputTokens,
        int savedTokens,
        double reductionPct,
        int inputLines,
        int outputLines
    ) {}

    Result analyze(String text, String query, Level level) {
        List<String> lines = List.of(text.split("\\r?\\n", -1));
        int inputLines = lines.size();
        int inputTokens = estimateTokens(text);
        List<String> terms = terms(query);

        if (terms.isEmpty() || lines.size() < 8) {
            return result(text, true, inputTokens, inputTokens, inputLines, inputLines);
        }

        List<LineScore> scored = new ArrayList<>();
        for (int index = 0; index < lines.size(); index++) {
            scored.add(new LineScore(index, lines.get(index), score(lines.get(index), terms)));
        }
        scored.sort((left, right) -> {
            int scoreCompare = Integer.compare(right.score(), left.score());
            return scoreCompare != 0 ? scoreCompare : Integer.compare(left.index(), right.index());
        });

        if (scored.stream().allMatch(line -> line.score() == 0)) {
            return result(text, true, inputTokens, inputTokens, inputLines, inputLines);
        }

        int keepCount = Math.max(3, Math.min(
            scored.size(),
            (int) Math.ceil(scored.size() * level.keepRatio)
        ));
        Set<Integer> kept = new LinkedHashSet<>();
        for (int index = 0; index < keepCount; index++) {
            kept.add(scored.get(index).index());
        }
        for (int index = 0; index < lines.size(); index++) {
            if (ERROR.matcher(lines.get(index)).find()) kept.add(index);
        }

        List<String> outputLines = new ArrayList<>();
        int omittedRun = 0;
        for (int index = 0; index < lines.size(); index++) {
            if (kept.contains(index)) {
                if (omittedRun > 0) {
                    outputLines.add("… " + omittedRun + " lines omitted by Simmiller …");
                    omittedRun = 0;
                }
                outputLines.add(lines.get(index));
            } else {
                omittedRun++;
            }
        }
        if (omittedRun > 0) {
            outputLines.add("… " + omittedRun + " lines omitted by Simmiller …");
        }

        String output = String.join("\n", outputLines);
        int outputTokens = estimateTokens(output);
        if (outputTokens >= inputTokens) {
            return result(text, true, inputTokens, inputTokens, inputLines, inputLines);
        }
        return result(output, false, inputTokens, outputTokens, inputLines, outputLines.size());
    }

    static int estimateTokens(String text) {
        if (text.isEmpty()) return 0;
        int bytes = text.getBytes(StandardCharsets.UTF_8).length;
        return Math.max(1, (int) Math.ceil(bytes / 4.0));
    }

    private static List<String> terms(String query) {
        Set<String> terms = new LinkedHashSet<>();
        for (String term : query.toLowerCase(Locale.ROOT).split("[^\\p{L}\\p{N}_-]+")) {
            if (term.length() >= 3) terms.add(term);
        }
        return List.copyOf(terms);
    }

    private static int score(String line, List<String> terms) {
        String lower = line.toLowerCase(Locale.ROOT);
        int score = 0;
        for (String term : terms) {
            if (lower.contains(term)) score += term.length() >= 8 ? 3 : 2;
        }
        if (ERROR.matcher(line).find()) score += 5;
        return score;
    }

    private static Result result(
        String output,
        boolean passedThrough,
        int inputTokens,
        int outputTokens,
        int inputLines,
        int outputLines
    ) {
        int saved = Math.max(0, inputTokens - outputTokens);
        double reduction = inputTokens == 0 ? 0 : Math.round(saved * 1000.0 / inputTokens) / 10.0;
        return new Result(
            output,
            passedThrough,
            inputTokens,
            outputTokens,
            saved,
            reduction,
            inputLines,
            outputLines
        );
    }

    private record LineScore(int index, String line, int score) {}
}
