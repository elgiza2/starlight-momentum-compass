package si.ceyo.app.assistant;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import android.widget.RemoteViews;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONObject;
import si.ceyo.app.R;

/** Crypto prices (BTC, ETH, SOL, TON) with 24h change from CoinGecko's public API; last result is cached for offline. */
public class CeyoMarketWidget extends AppWidgetProvider {
    static final String[][] COINS = { {"bitcoin", "BTC"}, {"ethereum", "ETH"}, {"solana", "SOL"}, {"the-open-network", "TON"} };

    public static String format(JSONObject o) {
        StringBuilder b = new StringBuilder();
        for (String[] coin : COINS) {
            JSONObject x = o.optJSONObject(coin[0]);
            if (x == null) continue;
            double p = x.optDouble("usd", 0), ch = x.optDouble("usd_24h_change", 0);
            String price = p >= 100 ? String.format(Locale.US, "$%,.0f", p) : String.format(Locale.US, "$%.2f", p);
            b.append(String.format(Locale.US, "%-4s %10s  %s%.1f%%\n", coin[1], price, ch >= 0 ? "▲" : "▼", Math.abs(ch)));
        }
        return b.toString().trim();
    }

    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        draw(c, m, ids);
        final PendingResult done = goAsync();
        new Thread(() -> {
            try {
                HttpURLConnection h = (HttpURLConnection) new URL("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,the-open-network&vs_currencies=usd&include_24hr_change=true").openConnection();
                h.setConnectTimeout(8000); h.setReadTimeout(8000);
                StringBuilder s = new StringBuilder();
                try (BufferedReader r = new BufferedReader(new InputStreamReader(h.getInputStream()))) { String l; while ((l = r.readLine()) != null) s.append(l); }
                String rows = format(new JSONObject(s.toString()));
                if (!rows.isEmpty()) Routines.prefs(c).edit().putString("m_rows", rows).putLong("m_at", System.currentTimeMillis()).apply();
            } catch (Exception ignored) { /* keep last cached prices */ }
            draw(c, m, m.getAppWidgetIds(new ComponentName(c, CeyoMarketWidget.class)));
            done.finish();
        }).start();
    }

    static void draw(Context c, AppWidgetManager m, int[] ids) {
        SharedPreferences p = Routines.prefs(c);
        long at = p.getLong("m_at", 0);
        for (int id : ids) {
            RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.ceyo_market_widget);
            v.setTextViewText(R.id.m_rows, p.getString("m_rows", "Loading prices…"));
            v.setTextViewText(R.id.m_time, at == 0 ? "" : new SimpleDateFormat("HH:mm", Locale.US).format(new Date(at)));
            v.setOnClickPendingIntent(R.id.m_ask, CeyoIntents.open(c, "/?ceyoSend=0&ceyoPrompt=" + Uri.encode("Give me a quick market outlook for BTC, ETH, SOL and TON today."), 501));
            v.setOnClickPendingIntent(R.id.m_rows, CeyoIntents.open(c, "/wallet", 502));
            m.updateAppWidget(id, v);
        }
    }
}
