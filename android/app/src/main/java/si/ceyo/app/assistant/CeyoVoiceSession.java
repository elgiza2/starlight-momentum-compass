package si.ceyo.app.assistant;

import android.content.Context;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import java.security.KeyStore;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import org.json.JSONObject;

/** Only an expiring user bearer session, encrypted with a non-exportable device key. No provider keys. */
public final class CeyoVoiceSession {
    private static final String ALIAS = "ceyo-voice-session-v1";
    private static SecretKey key() throws Exception {
        KeyStore store = KeyStore.getInstance("AndroidKeyStore"); store.load(null);
        if (store.containsAlias(ALIAS)) return (SecretKey) store.getKey(ALIAS, null);
        KeyGenerator generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
        generator.init(new KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
        return generator.generateKey();
    }
    public static void save(Context c, String token, long expires) {
        Routines.prefs(c).edit().remove("voice_key").apply();
        if (token.isEmpty() || expires <= System.currentTimeMillis() / 1000) { clear(c); return; }
        try {
            JSONObject payload = new JSONObject().put("token", token).put("expires", expires);
            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding"); cipher.init(Cipher.ENCRYPT_MODE, key());
            Routines.prefs(c).edit().putString("voice_session", Base64.encodeToString(cipher.doFinal(payload.toString().getBytes(java.nio.charset.StandardCharsets.UTF_8)), Base64.NO_WRAP))
                .putString("voice_iv", Base64.encodeToString(cipher.getIV(), Base64.NO_WRAP)).commit();
        } catch (Exception e) { clear(c); }
    }
    public static String token(Context c) {
        try {
            String data = Routines.prefs(c).getString("voice_session", ""); if (data.isEmpty()) return "";
            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.DECRYPT_MODE, key(), new GCMParameterSpec(128, Base64.decode(Routines.prefs(c).getString("voice_iv", ""), Base64.NO_WRAP)));
            JSONObject payload = new JSONObject(new String(cipher.doFinal(Base64.decode(data, Base64.NO_WRAP)), java.nio.charset.StandardCharsets.UTF_8));
            if (payload.optLong("expires") <= System.currentTimeMillis() / 1000 + 15) { clear(c); return ""; }
            return payload.optString("token");
        } catch (Exception e) { clear(c); return ""; }
    }
    public static void clear(Context c) { Routines.prefs(c).edit().remove("voice_session").remove("voice_iv").remove("voice_key").commit(); }
}