package so.wiptok.jetbrains;

import com.intellij.openapi.actionSystem.AnAction;
import com.intellij.openapi.actionSystem.AnActionEvent;
import com.intellij.openapi.actionSystem.CommonDataKeys;
import com.intellij.openapi.editor.Editor;
import com.intellij.openapi.ui.Messages;
import org.jetbrains.annotations.NotNull;

public final class WiptokAnalyzeAction extends AnAction {
    @Override
    public void actionPerformed(@NotNull AnActionEvent event) {
        Editor editor = event.getData(CommonDataKeys.EDITOR);
        if (editor == null || editor.getSelectionModel().getSelectedText() == null) {
            Messages.showWarningDialog(
                event.getProject(),
                "Select context in the editor first.",
                "Wiptok"
            );
            return;
        }
        String query = Messages.showInputDialog(
            event.getProject(),
            "What should Wiptok keep?",
            "Wiptok",
            Messages.getQuestionIcon()
        );
        if (query == null) return;

        WiptokCore.Result result = new WiptokCore().analyze(
            editor.getSelectionModel().getSelectedText(),
            query,
            WiptokCore.Level.BALANCED
        );
        Messages.showInfoMessage(
            event.getProject(),
            "Input: " + result.inputTokens()
                + " tokens\nEstimated use: " + result.outputTokens()
                + " tokens\nSaved: " + result.savedTokens()
                + " (" + result.reductionPct() + "%)",
            "Wiptok"
        );
    }
}
