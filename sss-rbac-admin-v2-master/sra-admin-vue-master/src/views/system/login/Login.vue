<template>
  <el-row class="a-login">
    <div class="a-login-inner">
      <div class="a-login-left">
        <!-- 修改 style 属性来调整图片大小 -->
        <el-image style="width: auto; height: 200px; object-fit: cover;" :src="imageUrl"></el-image>
      </div>
      <el-card class="a-login-right" shadow="always">
        <h2 style="text-align: center; padding-bottom: 16px;">
          欢迎登录成绩查询系统
        </h2>

        <el-form ref="loginFormRef" :model="loginForm" status-icon :rules="rules" size="large" v-if="!isQrCodeLogin">
          <el-form-item v-if="!isPhoneLogin" prop="username">
            <el-input placeholder="账号" :prefix-icon="UserFilled" v-model="loginForm.username"
                      autocomplete="off">
              <template #suffix>
                <el-image
                  @click="toggleUsernameVisibility"
                  :src="showUsername ? eyeOpenImageUrl : eyeClosedImageUrl"
                  style="width: 20px; height: 20px; cursor: pointer;"
                />
              </template>
            </el-input>
          </el-form-item>

          <el-form-item v-if="isPhoneLogin" prop="phone">
            <el-input placeholder="手机号" :prefix-icon="Phone" v-model="loginForm.phone"
                      autocomplete="off">
              <template #suffix>
                <el-image
                  @click="toggleUsernameVisibility"
                  :src="showUsername ? eyeOpenImageUrl : eyeClosedImageUrl"
                  style="width: 20px; height: 20px; cursor: pointer;"
                />
              </template>
            </el-input>
          </el-form-item>

          <el-form-item prop="password">
            <el-input placeholder="密码" :prefix-icon="Lock" v-model="loginForm.password"
                      @keypress.enter="submitForm(loginFormRef)"
                      :type="showPassword ? 'text' : 'password'"
                      autocomplete="off">
              <template #suffix>
                <el-image
                  @click="togglePasswordVisibility"
                  :src="showPassword ? eyeOpenImageUrl : eyeClosedImageUrl"
                  style="width: 20px; height: 20px; cursor: pointer;"
                />
              </template>
            </el-input>
          </el-form-item>

          <el-form-item prop="captcha">
            <el-input style="width: 75%;" placeholder="验证码" :prefix-icon="Connection"
                      @keydown.enter="submitForm(loginFormRef)"
                      v-model="loginForm.captcha">
            </el-input>
            <el-image @click="getVerifyCodeImage" style="width: 25%;cursor: pointer" :src="captcha"/>
          </el-form-item>
          <el-form-item>
            <el-checkbox v-model="loginForm.rememberMe">记住我</el-checkbox>
          </el-form-item>
          <el-form-item prop="agreement">
            <el-checkbox v-model="loginForm.agreement">
              我已阅读并同意<el-link type="primary" :underline="false" @click="showAgreement">《用户协议》</el-link>和<el-link type="primary" :underline="false" @click="showPrivacy">《隐私政策》</el-link>
            </el-checkbox>
          </el-form-item>
          <el-form-item>
            <el-button style="width: 48%;" type="primary" @click="submitForm(loginFormRef)" :loading="loading">
              登录
            </el-button>
            <el-button style="width: 48%;" type="default" @click="resetForm(loginFormRef)">
              重置
            </el-button>
          </el-form-item>
          <el-form-item>
            <el-button style="width: 48%;" type="primary" @click="toggleLoginType" :icon="isPhoneLogin ? UserFilled : Phone">
              {{ isPhoneLogin ? '使用账号登录' : '使用手机号登录' }}
            </el-button>
            <el-button style="width: 48%;" type="primary" @click="toggleQrCodeLogin">使用二维码登录</el-button>
          </el-form-item>
        </el-form>

        <!-- 二维码登录部分 -->
        <div v-if="isQrCodeLogin" style="text-align: center;">
          <h3>扫描二维码登录</h3>
          <img :src="qrCodeUrl" alt="二维码" />
          <el-button style="margin-top: 16px;" type="default" @click="toggleQrCodeLogin">切换到账号登录</el-button>
        </div>

        <!-- 用户协议弹窗 -->
        <el-dialog v-model="isAgreementDialogVisible" title="用户协议" :close-on-click-modal="false">
          <div style="height: 300px; overflow-y: auto;">
            <p>用户协议的具体内容</p>
            <p>欢迎您使用成绩查询系统（以下简称 “查询系统”）。为保障您的权益，请在使用前仔细阅读本用户协议（以下简称 “本协议”）。</p>
             <p> 一、服务内容与使用规则本系统旨在为用户提供便捷的成绩查询服务。您应确保使用本系统时提供的个人信息真实有效。不得利用本系统从事任何违法违规活动，包括但不限于发布虚假信息、传播恶意软件、侵犯他人隐私或知识产权等。同时，禁止使用任何自动化工具或脚本对系统进行干扰、破坏或未经授权的数据采集。</p><p>二、账号与安全您需妥善保管账号及密码，对使用该账号进行的所有操作负责。若发现账号异常，应立即通知我们。我们将采取合理措施保障系统安全，但对于因您个人原因导致的账号泄露或损失，我们不承担责任。</p><p>三、隐私保护我们重视您的隐私，仅在必要范围内收集、使用和存储您的个人信息，用于提供服务、改进产品及遵守法律法规。未经您同意，不会向第三方披露您的信息，但法律要求或为保护系统安全及其他用户权益的情况除外。</p><p>四、知识产权本系统及相关内容（包括但不限于软件、界面设计、文字、图片等）的知识产权归我们所有。您仅被授予有限的使用许可，不得复制、修改、传播或用于其他商业目的。</p><p>五、服务变更与终止我们有权根据实际情况变更、暂停或终止服务，并通过系统公告等方式通知您。若您违反本协议，我们有权不经通知随时终止您对本系统的使用权限。</p><p>六、责任限制对于因系统故障、网络问题、不可抗力等原因导致的服务中断、数据丢失或其他损失，我们不承担责任。在法律允许范围内，我们对您的赔偿责任不超过您因使用本系统而支付的费用（如有）。</p><p>七、法律适用与争议解决本协议适用 [具体法律]。如发生争议，双方应首先友好协商；协商不成的，任何一方均可向有管辖权的人民法院提起诉讼。通过使用本系统，即表示您已阅读、理解并接受本协议的所有条款。如有疑问，请联系我们的客服。</p>
          </div>
          <template #footer>
            <el-button @click="closeAgreementDialog">关闭</el-button>
          </template>
        </el-dialog>

        <!-- 隐私政策弹窗 -->
        <el-dialog v-model="isPrivacyDialogVisible" title="隐私政策" :close-on-click-modal="false">
          <div style="height: 300px; overflow-y: auto;">
            <p>隐私政策具体内容:</p>
            <p>我们深知您的隐私至关重要，因此制定本隐私政策，向您说明成绩查询系统（以下简称 “查询系统”）如何收集、使用、存储和保护您的个人信息。</p><p>一、信息收集在您使用本系统时，我们会收集必要的信息以提供服务。例如，您登录时输入的账号和密码，用于身份验证，确保只有您能访问个人成绩信息。此外，我们可能收集您的设备信息，如设备型号、操作系统版本，以优化系统在不同设备上的兼容性和性能。</p><p>二、信息使用收集的信息仅用于实现服务目的。我们会用您的账号信息确认您的身份，展示准确的成绩数据。设备信息帮助我们识别并解决可能出现的技术问题，提升系统稳定性。未经您明确同意，我们不会将您的个人信息用于其他无关商业用途。</p><p>三、信息存储我们将您的个人信息存储在安全的服务器上，采取多种安全措施防止数据泄露、篡改或丢失。这些措施包括数据加密、访问控制、定期备份等。存储期限以实现服务目的所需的最短时间为原则，同时遵守相关法律法规的要求。</p><p>四、信息共享我们不会向第三方共享您的个人信息，除非以下情况：获得您的明确同意；法律要求我们共享；为保护本系统及其他用户的合法权益，在必要范围内与合作伙伴（如技术服务提供商）共享，但会确保他们遵守严格的保密义务。</p><p>五、您的权利您有权随时访问、更正或删除您的个人信息。若您对个人信息处理有任何疑问或投诉，可通过本系统提供的联系方式与我们沟通，我们将在规定时间内予以回复和处理。</p><p>六、政策更新我们可能根据法律法规变化或业务调整更新本隐私政策。更新内容将在本系统显著位置公布，若政策变更涉及重大权益调整，我们会通过更直接的方式通知您，如站内信、弹窗提示等。通过使用本系统，即表示您接受本隐私政策。我们致力于保护您的隐私，为您提供安全、可靠的成绩查询服务。</p>
          </div>
          <template #footer>
            <el-button @click="closePrivacyDialog">关闭</el-button>
          </template>
        </el-dialog>

      </el-card>
    </div>
  </el-row>
</template>

<script setup lang="ts">
import { nextTick, onMounted, reactive, ref } from "vue";
import type { ElForm } from 'element-plus';
import { ElMessage, ElDialog } from "element-plus";
import { Connection, Lock, UserFilled, Phone } from "@element-plus/icons-vue";
import { getCaptcha, login } from "@/api/system/sys-login-api";
import { useRoute, useRouter } from "vue-router";
import 'element-plus/theme-chalk/display.css';
import { ApiResultEnum } from "@/api/ApiResultEnum";
import { getSm2 } from '@/utils/smUtil';
import QRCode from 'qrcode';

const sm2 = getSm2();
const router = useRouter();
const route = useRoute();

type FormInstance = InstanceType<typeof ElForm>
const loginFormRef = ref<FormInstance>();

// 登录加载中
const loading = ref<boolean>(false);

// 验证码
const captcha = ref<string>('');

// 图片链接
const imageUrl = ref<string>('https://img.ixintu.com/upload/jpg/20210525/464e65467019d8009dac750e0edf16b9_77423_794_624.jpg!con');

// 表单对象
const loginForm = reactive({
  username: '',
  password: '',
  phone: '',
  captcha: '',
  captchaId: '', // 验证码ID
  publicKey: [], // 公钥
  rememberMe: true,
  agreement: false // 用户协议勾选状态
});

// 表单校验规则
const rules = reactive({
  username: [{ required: true, min: 2, max: 16, message: '长度限制2~16', trigger: 'blur' }],
  phone: [{ required: true, pattern: /^\d{11}$/, message: '请输入有效的11位手机号', trigger: 'blur' }],
  password: [{ required: true, min: 6, max: 30, message: '长度限制6~30', trigger: 'blur' }],
  captcha: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
  agreement: [{ required: true, message: '请阅读并同意用户协议和隐私政策', trigger: 'change' }] // 添加协议必填校验
});

// 用户协议弹窗显示状态
const isAgreementDialogVisible = ref(false);
// 隐私政策弹窗显示状态
const isPrivacyDialogVisible = ref(false);

// 标记是否已查看并关闭用户协议和隐私政策对话框
const hasViewedAndClosedDialogs = ref(false);

// 控制账号显示状态
const showUsername = ref(false);
// 控制密码显示状态
const showPassword = ref(false);

// 眼睛打开状态的图片URL
const eyeOpenImageUrl = ref<string>('https://tse4-mm.cn.bing.net/th/id/OIP-C.uesnTiXB-Dzxqqfdy-_7fgHaHa?rs=1&pid=ImgDetMain'); 
// 眼睛关闭状态的图片URL
const eyeClosedImageUrl = ref<string>('https://ts1.tc.mm.bing.net/th/id/OIP-C.sSlTnfjwisK6mINvrBuHbwHaHa?w=187&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2'); 

// 切换手机号和账号的状态
const isPhoneLogin = ref(false);

const qrCodeUrl = ref<string>('');
const isQrCodeLogin = ref<boolean>(false);
const qrCodeToken = ref<string>('');
const qrCodeCheckInterval = ref<NodeJS.Timeout | null>(null);

onMounted(() => {
  getVerifyCodeImage();
});
/**
 * 生成二维码
 */
 const generateQRCode = () => {
  const qrCodeData = 'your_qr_code_data_here'; // 这里可以是你的二维码数据，例如一个临时的登录令牌
  QRCode.toDataURL(qrCodeData, { width: 200 })
    .then(url => {
      qrCodeUrl.value = url;
    })
    .catch(err => {
      console.error('生成二维码失败', err);
    });
};

onMounted(() => {
  getVerifyCodeImage();
  generateQRCode(); // 生成二维码
});
/**
 * 获取验证码
 */
const getVerifyCodeImage = () => {
  let timestamp = new Date().getTime();
  getCaptcha(timestamp).then((res: any) => {
    if (res.code === ApiResultEnum.SUCCESS) {
      captcha.value = `data:image/jpeg;base64,${res.data.imgBase64}`;
      loginForm.captchaId = res.data.captchaId;
      loginForm.publicKey = res.data.publicKey;
    }
  });
}

/**
 * 提交登录信息
 * @param formEl FormInstance
 */
const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  if (!hasViewedAndClosedDialogs.value) {
    ElMessage.warning('请先阅读并关闭用户协议和隐私政策');
    return;
  }
  formEl.validate((valid: any) => {
    if (valid) {
      loading.value = true;

      // see https://github.com/JuneAndGreen/sm-crypto/issues/72
      let encPassword = '04' + sm2.doEncrypt(loginForm.password, loginForm.publicKey);
      let loginParams = { password: '' };
      Object.assign(loginParams, loginForm); // 合并对象
      loginParams.password = encPassword;

      // 根据 isPhoneLogin 决定使用手机号还是账号
      if (isPhoneLogin.value) {
        loginParams.username = loginParams.phone;
        delete loginParams.phone;
      }

      nextTick(() => {
        login(loginParams).then((res: any) => {
          console.log(JSON.stringify(res))
          if (res.code === ApiResultEnum.SUCCESS) {
            if (route.query.redirect) {
              if (route.query.redirect) {
                router.push({ name: route.query.redirect + '' });
              }
            } else {
              router.push({ name: 'Home' });
            }
          } else {
            ElMessage.error(res.message);
            getVerifyCodeImage();
          }
          loading.value = false;
        });
      });
    }
  });
}

/**
 * 显示用户协议弹窗
 */
const showAgreement = () => {
  isAgreementDialogVisible.value = true;
}

/**
 * 显示隐私政策弹窗
 */
const showPrivacy = () => {
  isPrivacyDialogVisible.value = true;
}

/**
 * 关闭用户协议对话框
 */
const closeAgreementDialog = () => {
  isAgreementDialogVisible.value = false;
}

/**
 * 关闭隐私政策对话框
 */
const closePrivacyDialog = () => {
  isPrivacyDialogVisible.value = false;
  hasViewedAndClosedDialogs.value = true;
}

/**
 * 重置表单
 * @param formEl FormInstance
 */
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loginForm.rememberMe = true;
  loginForm.agreement = false;
  captcha.value = '';
  getVerifyCodeImage();
  hasViewedAndClosedDialogs.value = false; // 重置时将标记设为false
}

/**
 * 切换账号显示状态
 */
const toggleUsernameVisibility = () => {
  showUsername.value = !showUsername.value;
}

/**
 * 切换密码显示状态
 */
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
}

/**
 * 切换登录类型
 */
const toggleLoginType = () => {
  isPhoneLogin.value = !isPhoneLogin.value;
}
/**
 * 切换二维码登录状态
 */
 const toggleQrCodeLogin = () => {
  isQrCodeLogin.value = !isQrCodeLogin.value;
  if (isQrCodeLogin.value) {
    generateQRCode(); // 生成二维码
  }
};
</script>

<style scoped src="./Login.css"></style>