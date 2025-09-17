import Card from "./Card";
import CTA from "./CTA";

export default function CardSection() {
  return (
    <section className="flex flex-col justify-center gap-3 py-7 px-6 bg-gray-50 z-20">
      <div className="flex flex-col w-full justify-center items-center pt-5 pb-7">
        <span className="text-3xl">يمكنك إختيار وتصفح القسم المناسب لك</span>
        <span className="text-2xl"> لإيجاد كل الإستفسارات التي تحتاجها .</span>
      </div>
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        <Card
          title=" موظفينا "
          type="الموظفين"
          description="طريقة تقديم طلبات الإجازة.
تعليمات استخدام نظام الحضور والانصراف.
دليل الوصول لملفات الموظفين."
        >
          <CTA
            title="إبحث عن إجابتك الأن"
            color="bg-secondry-200 hover:bg-secondry-300 text-primary-900 "
          />
        </Card>
        <Card
          title="طلاّبنا"
          type="الطلاّب"
          description="جدول المحاضرات والامتحانات.
شروح مبسطة حول كيفية استخدام المنصة.
إجابات على أكثر الأسئلة شيوعاً."
        >
          <CTA
            title="إبحث عن إجابتك الأن"
            color="bg-secondry-200 hover:bg-secondry-300 text-primary-900 "
          />
        </Card>

        <Card
          title="أعضاء هيئة التدريس"
          type="أعضاء هيئة التدريس"
          description="سياسات وقوانين متعلقة بالتدريس.
أدوات للتواصل مع الطلبة بشكل أسرع.
خطوات رفع المحاضرات والمواد التعليمية."
        >
          <CTA
            title="إبحث عن إجابتك الأن"
            color="bg-secondry-200 hover:bg-secondry-300 text-primary-900 "
          />
        </Card>
      </div>
    </section>
  );
}
