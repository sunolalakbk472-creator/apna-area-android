APNA AREA ANDROID APP PROJECT

یہ Capacitor Android project ہے۔ اس میں آپ کی دی ہوئی HTML فائل www/index.html کے طور پر شامل ہے۔ ویب سائٹ کے موجودہ HTML/CSS/JavaScript اور رنگوں کو جان بوجھ کر تبدیل نہیں کیا گیا۔

APK بنانے کا طریقہ:
1) اس ZIP کو GitHub repository میں upload کریں (یا اس کے اندر موجود تمام files repository کے root میں رکھیں)۔
2) GitHub میں Actions کھولیں۔
3) “Build Apna Area Android APK” workflow منتخب کریں۔
4) Run workflow دبائیں۔
5) Build مکمل ہونے پر Artifacts میں apna-area-debug-apk.zip ڈاؤن لوڈ کریں اور اس میں app-debug.apk ہوگا۔

اہم تکنیکی نوٹ:
- یہ source project ہے، پہلے سے compiled APK نہیں۔ APK GitHub Actions پر build ہوگا۔
- HTML میں Google sign-in کے لیے signInWithPopup اور فون OTP کے لیے Firebase reCAPTCHA استعمال ہوتا ہے۔ Android WebView میں یہ دونوں flows پابندی یا ناکامی کا سامنا کر سکتے ہیں۔ اس لیے APK بننے کے بعد حقیقی Google login اور OTP کی جانچ ضروری ہے؛ Play Store پر شائع کرنے سے پہلے ممکنہ native authentication integration درکار ہو سکتی ہے۔
- Firebase کی Authorized domains میں اگر ضروری ہو تو Capacitor app کے OAuth flow کے مطابق domains/configuration کی الگ ترتیب درکار ہوگی۔
- یہ debug APK ہے، Play Store کے لیے signed release AAB نہیں۔ Play Store اشاعت کے لیے signing key، AAB، privacy policy اور Play Console کی ضروریات پوری کرنا ہوں گی۔
- Firebase credentials HTML میں وہی ہیں جو اصل فائل میں تھے؛ کوئی نئے credentials شامل نہیں کیے گئے۔
