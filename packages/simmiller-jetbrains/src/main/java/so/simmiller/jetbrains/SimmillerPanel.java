package so.simmiller.jetbrains;

import com.intellij.ui.components.JBLabel;
import com.intellij.ui.components.JBScrollPane;
import com.intellij.ui.components.JBTextArea;
import com.intellij.ui.components.JBTextField;
import com.intellij.util.ui.JBUI;

import javax.swing.JButton;
import javax.swing.JComboBox;
import javax.swing.JPanel;
import java.awt.BorderLayout;
import java.awt.GridLayout;

final class SimmillerPanel {
    private final JPanel panel = new JPanel(new BorderLayout(12, 12));
    private final JBTextField query = new JBTextField();
    private final JComboBox<SimmillerCore.Level> level =
        new JComboBox<>(SimmillerCore.Level.values());
    private final JBTextArea source = new JBTextArea();
    private final JBTextArea output = new JBTextArea();
    private final JBLabel status = new JBLabel("Paste context to begin.");
    private final JBLabel inputTokens = new JBLabel("0");
    private final JBLabel outputTokens = new JBLabel("0");
    private final JBLabel savedTokens = new JBLabel("0");
    private final JBLabel reduction = new JBLabel("0%");

    SimmillerPanel() {
        panel.setBorder(JBUI.Borders.empty(12));
        JPanel controls = new JPanel(new BorderLayout(8, 8));
        JPanel queryRow = new JPanel(new GridLayout(1, 2, 8, 8));
        queryRow.add(query);
        queryRow.add(level);
        controls.add(queryRow, BorderLayout.NORTH);

        source.setLineWrap(false);
        source.setRows(12);
        controls.add(new JBScrollPane(source), BorderLayout.CENTER);

        JButton analyze = new JButton("Analyze context");
        analyze.addActionListener(event -> analyze());
        controls.add(analyze, BorderLayout.SOUTH);

        JPanel metrics = new JPanel(new GridLayout(1, 4, 8, 8));
        metrics.add(metric("Input", inputTokens));
        metrics.add(metric("Estimated use", outputTokens));
        metrics.add(metric("Saved", savedTokens));
        metrics.add(metric("Reduction", reduction));

        output.setEditable(false);
        output.setLineWrap(false);
        JPanel results = new JPanel(new BorderLayout(8, 8));
        results.add(metrics, BorderLayout.NORTH);
        results.add(status, BorderLayout.CENTER);
        results.add(new JBScrollPane(output), BorderLayout.SOUTH);

        panel.add(controls, BorderLayout.CENTER);
        panel.add(results, BorderLayout.SOUTH);
    }

    JPanel component() {
        return panel;
    }

    void setSource(String text) {
        source.setText(text);
        source.setCaretPosition(0);
    }

    private JPanel metric(String label, JBLabel value) {
        JPanel card = new JPanel(new BorderLayout());
        card.add(new JBLabel(label), BorderLayout.NORTH);
        card.add(value, BorderLayout.SOUTH);
        card.setBorder(JBUI.Borders.empty(8));
        return card;
    }

    private void analyze() {
        String text = source.getText();
        if (text.trim().isEmpty()) {
            status.setText("Paste context to begin.");
            output.setText("");
            return;
        }
        SimmillerCore.Result result = new SimmillerCore().analyze(
            text,
            query.getText(),
            (SimmillerCore.Level) level.getSelectedItem()
        );
        inputTokens.setText(Integer.toString(result.inputTokens()));
        outputTokens.setText(Integer.toString(result.outputTokens()));
        savedTokens.setText(Integer.toString(result.savedTokens()));
        reduction.setText(result.reductionPct() + "%");
        output.setText(result.output());
        status.setText(result.passedThrough()
            ? "Pass-through: the candidate was not smaller or the query was too vague."
            : "Candidate selected " + result.outputLines() + " of " + result.inputLines() + " lines.");
    }
}
