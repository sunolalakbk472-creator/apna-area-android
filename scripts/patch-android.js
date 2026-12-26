const fs = require('fs');
const path = require('path');
const manifestPath = path.join(process.cwd(), 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(manifestPath)) {
  console.error('AndroidManifest.xml not found. Run npx cap add android first.');
  process.exit(1);
}
let xml = fs.readFileSync(manifestPath, 'utf8');
const permissions = [
  'android.permission.INTERNET',
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.ACCESS_FINE_LOCATION',
  'android.permission.CAMERA',
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.READ_MEDIA_IMAGES',
  'android.permission.READ_MEDIA_VIDEO',
  'android.permission.READ_EXTERNAL_STORAGE'
];
for (const permission of permissions) {
  const tag = `<uses-permission android:name="${permission}" />`;
  if (!xml.includes(`android:name="${permission}"`)) {
    xml = xml.replace('<application', `${tag}\n    <application`);
  }
}
xml = xml.replace('<application', '<application android:usesCleartextTraffic="false"');
fs.writeFileSync(manifestPath, xml);
console.log('Android manifest permissions checked and patched.');

// Enable native Google sign-in in the Capacitor Firebase Authentication plugin.
const variablesPath = path.join(process.cwd(), 'android', 'variables.gradle');
if (fs.existsSync(variablesPath)) {
  let variables = fs.readFileSync(variablesPath, 'utf8');
  if (!variables.includes('rgcfaIncludeGoogle')) {
    const lastBrace = variables.lastIndexOf('}');
    if (lastBrace >= 0) variables = variables.slice(0, lastBrace) + "    rgcfaIncludeGoogle = true\n" + variables.slice(lastBrace);
    fs.writeFileSync(variablesPath, variables);
  }
}
// Apply Google Services only when the owner's real Firebase Android file is supplied.
const googleServicesJson = path.join(process.cwd(), 'android', 'app', 'google-services.json');
if (fs.existsSync(googleServicesJson)) {
  const rootGradle = path.join(process.cwd(), 'android', 'build.gradle');
  if (fs.existsSync(rootGradle)) {
    let gradle = fs.readFileSync(rootGradle, 'utf8');
    if (!gradle.includes('com.google.gms:google-services')) {
      gradle = gradle.replace(/dependencies\s*\{/, match => `${match}\n        classpath 'com.google.gms:google-services:4.4.2'`);
      fs.writeFileSync(rootGradle, gradle);
    }
  }
  const appGradle = path.join(process.cwd(), 'android', 'app', 'build.gradle');
  if (fs.existsSync(appGradle)) {
    let gradle = fs.readFileSync(appGradle, 'utf8');
    if (!gradle.includes("com.google.gms.google-services")) {
      gradle += "\napply plugin: 'com.google.gms.google-services'\n";
      fs.writeFileSync(appGradle, gradle);
    }
  }
  console.log('Firebase Android configuration found; Google Services Gradle plugin enabled.');
} else {
  console.warn('google-services.json is not present. APK can compile, but native Google/Phone auth and FCM push cannot be fully configured or tested until Firebase Android app setup is completed.');
}

