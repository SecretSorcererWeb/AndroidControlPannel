#include <jni.h>
#include <string>
#include <cstdio>
#include <array>
#include <memory>

extern "C" JNIEXPORT jstring JNICALL
Java_com_dev_androidcontrolpannel_MainActivity_execNativeShell(
        JNIEnv* env,
        jobject /* this */,
        jstring command) {

    const char* cmd = env->GetStringUTFChars(command, nullptr);
    std::string fullCmd = std::string(cmd) + " 2>&1";
    env->ReleaseStringUTFChars(command, cmd);

    std::array<char, 256> buffer;
    std::string result;

    std::unique_ptr<FILE, decltype(&pclose)> pipe(popen(fullCmd.c_str(), "r"), pclose);
    if (!pipe) {
        return env->NewStringUTF("ERROR: Failed to open native pipe");
    }

    while (fgets(buffer.data(), buffer.size(), pipe.get()) != nullptr) {
        result += buffer.data();
    }

    if (result.empty()) {
        result = "OK (exit 0)";
    }

    return env->NewStringUTF(result.c_str());
}
