package so.simmiller.jetbrains;

import com.intellij.openapi.project.Project;
import com.intellij.openapi.wm.ToolWindow;
import com.intellij.openapi.wm.ToolWindowFactory;
import com.intellij.ui.content.Content;
import com.intellij.ui.content.ContentFactory;
import org.jetbrains.annotations.NotNull;

public final class SimmillerToolWindowFactory implements ToolWindowFactory {
    @Override
    public void createToolWindowContent(@NotNull Project project, @NotNull ToolWindow toolWindow) {
        SimmillerPanel panel = new SimmillerPanel();
        Content content = ContentFactory.getInstance().createContent(
            panel.component(),
            "Token Dashboard",
            false
        );
        toolWindow.getContentManager().addContent(content);
    }
}
