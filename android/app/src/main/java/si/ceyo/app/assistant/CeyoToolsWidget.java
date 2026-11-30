package si.ceyo.app.assistant;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.net.Uri;
import android.widget.RemoteViews;
import si.ceyo.app.R;

/** Quick tools: voice memo, scan text from a photo, read a link, plan daily tasks — each opens Ceyo ready to go. */
public class CeyoToolsWidget extends AppWidgetProvider {
    static String prompt(String text) { return "/?ceyoSend=0&ceyoPrompt=" + Uri.encode(text); }

    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) {
            RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.ceyo_tools_widget);
            v.setOnClickPendingIntent(R.id.t_memo, CeyoIntents.open(c, "/?ceyoVoice=1&ceyoSend=0&ceyoPrompt=" + Uri.encode("Voice memo: "), 401));
            v.setOnClickPendingIntent(R.id.t_scan, CeyoIntents.open(c, prompt("Extract all text from this photo as clean Markdown (attach it with +): "), 402));
            v.setOnClickPendingIntent(R.id.t_link, CeyoIntents.open(c, prompt("Summarize this link in 5 bullets: "), 403));
            v.setOnClickPendingIntent(R.id.t_tasks, CeyoIntents.open(c, prompt("Plan my day. My tasks: "), 404));
            m.updateAppWidget(id, v);
        }
    }
}
