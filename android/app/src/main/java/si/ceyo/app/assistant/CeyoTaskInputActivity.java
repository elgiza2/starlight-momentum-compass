package si.ceyo.app.assistant;

import android.app.Activity;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Small glass sheet over the home screen to add a task to the Today widget without opening the app. */
public class CeyoTaskInputActivity extends Activity {
    private int dp(int n) { return Math.round(n * getResources().getDisplayMetrics().density); }
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        LinearLayout root = new LinearLayout(this); root.setGravity(Gravity.CENTER); root.setFitsSystemWindows(true);
        LinearLayout card = new LinearLayout(this); card.setOrientation(LinearLayout.HORIZONTAL); card.setGravity(Gravity.CENTER_VERTICAL);
        card.setPadding(dp(16), dp(10), dp(10), dp(10)); card.setClickable(true);
        GradientDrawable bg = new GradientDrawable(); bg.setColor(0xF2141418); bg.setStroke(dp(1), 0x25FFFFFF); bg.setCornerRadius(dp(26)); card.setBackground(bg);
        EditText input = new EditText(this); input.setHint("New task"); input.setTextColor(0xFFFFFFFF); input.setHintTextColor(0x80FFFFFF);
        input.setBackground(null); input.setSingleLine(true); input.setImeOptions(EditorInfo.IME_ACTION_DONE);
        TextView add = new TextView(this); add.setText("Add"); add.setTextColor(0xFF000000); add.setTextSize(14); add.setGravity(Gravity.CENTER);
        GradientDrawable pill = new GradientDrawable(); pill.setColor(0xFFFFFFFF); pill.setCornerRadius(dp(20)); add.setBackground(pill); add.setPadding(dp(16), dp(8), dp(16), dp(8));
        Runnable save = () -> { String text = input.getText().toString().trim(); if (text.isEmpty()) { input.setError("Enter a task"); return; } CeyoTasksWidget.add(this, text); finish(); };
        add.setOnClickListener(v -> save.run());
        input.setOnEditorActionListener((v, id, e) -> { if (id != EditorInfo.IME_ACTION_DONE) return false; save.run(); return true; });
        card.addView(input, new LinearLayout.LayoutParams(0, -2, 1)); card.addView(add);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2); lp.setMargins(dp(12), 0, dp(12), dp(16));
        root.addView(card, lp);
        setContentView(root);
        getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE | WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        input.requestFocus();
    }
}
