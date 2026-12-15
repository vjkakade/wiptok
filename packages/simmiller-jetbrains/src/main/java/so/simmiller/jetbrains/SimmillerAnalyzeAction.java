package so.simmiller.jetbrains;

import com.intellij.openapi.actionSystem.AnAction;
import com.intellij.openapi.actionSystem.AnActionEvent;
import com.intellij.openapi.actionSystem.CommonDataKeys;
import com.intellij.openapi.editor.Editor;
import com.intellij.openapi.ui.Messages;
import org.jetbrains.annotations.NotNull;

public final class SimmillerAnalyzeAction extends AnAction {
    @Override
    public void actionPerformed(@NotNull AnActionEvent event) {
        Editor editor = event.getData(CommonDataKeys.EDITOR);
        if (editor == null || editor.getSelectionModel().getSelectedText() == null) {
            Messages.showWarningDialog(
                event.getProject(),
                "Select context in the editor first.",
                "Simmiller"
            );
            return;
        }
        String query = Messages.showInputDialog(
            event.getProject(),
            "What should Simmiller keep?",
            "Simmiller",
            Messages.getQuestionIcon()
        );
        if (query == null) return;

        SimmillerCore.Result result = new SimmillerCore().analyze(
            editor.getSelectionModel().getSelectedText(),
            query,
            SimmillerCore.Level.BALANCED
        );
        Messages.showInfoMessage(
            event.getProject(),
            "Input: " + result.inputTokens()
                + " tokens\nEstimated use: " + result.outputTokens()
                + " tokens\nSaved: " + result.savedTokens()
                + " (" + result.reductionPct() + "%)",
            "Simmiller"
        );
    }
}
