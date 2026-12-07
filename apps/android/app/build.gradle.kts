plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

// CI passes the version: ./gradlew assembleRelease -PappVersion=1.0.0 -PappVersionCode=10000
val appVersion = (project.findProperty("appVersion") as String?) ?: "1.0.0"
val appVersionCode = ((project.findProperty("appVersionCode") as String?) ?: "10000").toInt()

android {
    namespace = "trade.sipwise.laadmin"
    compileSdk = 35

    defaultConfig {
        applicationId = "trade.sipwise.laadmin"
        minSdk = 26
        targetSdk = 35
        versionCode = appVersionCode
        versionName = appVersion
        buildConfigField("String", "SITE_HOST", "\"lms.sipwise.trade\"")
    }

    // Signing: with ANDROID_KEYSTORE_FILE set (CI secrets) the release APK is signed with your own key, so updates install over
    // older versions. Without it the APK is signed with the debug key so it still installs (but cannot update over a differently signed one).
    val keystorePath = System.getenv("ANDROID_KEYSTORE_FILE")
    signingConfigs {
        if (!keystorePath.isNullOrBlank()) {
            create("release") {
                storeFile = file(keystorePath)
                storePassword = System.getenv("ANDROID_KEYSTORE_PASSWORD")
                keyAlias = System.getenv("ANDROID_KEY_ALIAS")
                keyPassword = System.getenv("ANDROID_KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = if (!keystorePath.isNullOrBlank()) signingConfigs.getByName("release") else signingConfigs.getByName("debug")
        }
    }

    buildFeatures { buildConfig = true; compose = true }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}

// androidbrowserhelper pulls in a browser alpha that needs compileSdk 36; the stable release is enough.
configurations.all { resolutionStrategy.force("androidx.browser:browser:1.8.0") }

dependencies {
    implementation("com.google.androidbrowserhelper:androidbrowserhelper:2.6.0")
    implementation("androidx.browser:browser:1.8.0")
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.fragment:fragment-ktx:1.8.5")
    implementation("androidx.biometric:biometric:1.1.0")
    implementation("androidx.security:security-crypto:1.1.0-alpha06")
    implementation("androidx.glance:glance-appwidget:1.1.1")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.9.0")
}
