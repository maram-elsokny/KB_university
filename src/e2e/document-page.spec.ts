import { test, expect } from '@playwright/test';

test.describe('DocumentPage E2E', () => {

  test.beforeEach(async ({ page }) => {
    await page.route('/QandA', async route => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify([
          {
            id: '1',
            question:'كيفية إعادة تعيين كلمة المرور؟',
            beforeAnswer: "في بعض الأحيان قد يواجه المستخدم مشكلة في تسجيل الدخول بسبب نسيان كلمة المرور أو فقدانها \n لتسهيل عملية استرجاع الوصول إلى حسابك، قم باتباع الخطوات التالية:",
            steps: " انتقل إلى صفحة تسجيل الدخول على الموقع.\n اضغط على رابط 'نسيت كلمة المرور؟'.\n أدخل عنوان بريدك الإلكتروني المرتبط بحسابك.\n تحقق من بريدك الإلكتروني للحصول على رابط إعادة تعيين كلمة المرور.\n اتبع الرابط وأدخل كلمة مرور جديدة.\n قم بتأكيد كلمة المرور الجديدة وحفظ التغييرات.\n حاول تسجيل الدخول باستخدام كلمة المرور الجديدة.",
            note: "إذا لم تصلك الرسالة خلال 10 دقائق، تحقق من مجلد البريد العشوائي (Spam)\nفي حال استمرار المشكلة، يرجى التواصل مع فريق الدعم"
          },
          {
            id: '2',
            question: 'سؤال ثاني',
            beforeAnswer: 'شرح ثاني',
            steps: 'خطوة ١\nخطوة ٢',
            note: 'ملاحظة'
          }
        ])
      });
    });

    await page.goto('/document/1');
  });

  test('renders Q&A when data is loaded', async ({ page }) => {
    await expect(page.getByText('كيفية إعادة تعيين كلمة المرور؟')).toBeVisible();
    await expect(page.getByText("في بعض الأحيان قد يواجه المستخدم مشكلة في تسجيل الدخول بسبب نسيان كلمة المرور أو فقدانها \n لتسهيل عملية استرجاع الوصول إلى حسابك، قم باتباع الخطوات التالية:")).toBeVisible();
    await expect(page.getByText(" انتقل إلى صفحة تسجيل الدخول على الموقع.\n اضغط على رابط 'نسيت كلمة المرور؟'.\n أدخل عنوان بريدك الإلكتروني المرتبط بحسابك.\n تحقق من بريدك الإلكتروني للحصول على رابط إعادة تعيين كلمة المرور.\n اتبع الرابط وأدخل كلمة مرور جديدة.\n قم بتأكيد كلمة المرور الجديدة وحفظ التغييرات.\n حاول تسجيل الدخول باستخدام كلمة المرور الجديدة.")).toBeVisible();
    await expect(page.getByText(/إذا لم تصلك الرسالة خلال 10 دقائق.*في حال استمرار المشكلة/)).toBeVisible();
  });

  test('can click rating buttons', async ({ page }) => {
    const happyBtn = page.getByTestId('happy-icon');
    await happyBtn.click();
    await expect(happyBtn).toHaveClass(/scale-150/);

    const neutralBtn = page.getByTestId('natural-icon');
    await neutralBtn.click();
    await expect(neutralBtn).toHaveClass(/scale-150/);
  });

});
