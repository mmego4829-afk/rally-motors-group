"use client";

import React from "react";
import Link from "next/link";
import { FileText, ShieldCheck, Mail, Phone, MessageCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CONTACT_INFO } from "@/data/content";

export default function TermsOfServicePage() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  const sections = isAr
    ? [
        {
          title: "1. الموافقة على الشروط",
          body: "مرحباً بك في رالي موتورز جروب. تحكم شروط الاستخدام هذه («الشروط») وصولك إلى موقعنا الإلكتروني واستخدامك له، بما في ذلك أي محتوى ووظائف وخدمات مقدمة («الموقع»). بدخولك إلى الموقع أو استخدامه، فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق على هذه الشروط، فلا يجوز لك الدخول إلى الموقع أو استخدامه.",
        },
        {
          title: "2. استخدام موقعنا وخدماتنا",
          body: "توافق على استخدام الموقع لأغراض مشروعة فقط. يمكنك تصفح محتوانا، واستكشاف قوائم متجر السيارات الكهربائية (EV Shop)، واستخدام نماذج الاستفسار للغرض المخصص لها. يُحظر عليك استخدام الموقع للقيام بأي نشاط قد يضر أو يعطل أو يضعف وظائف الموقع أو أمانه.",
        },
        {
          title: "3. حقوق الملكية الفكرية",
          body: "الموقع وكامل محتوياته وميزاته ووظائفه (بما في ذلك على سبيل المثال لا الحصر جميع المعلومات والبرمجيات والنصوص والعروض والصور والفيديو والصوت وتصميمها) مملوكة لشركة رالي موتورز جروب أو الجهات المرخصة لها أو غيرهم من مزودي هذه المواد، ومحمية بموجب قوانين حقوق النشر والعلامات التجارية وغيرها من قوانين الملكية الفكرية الدولية.",
        },
        {
          title: "4. قوائم ومعلومات السيارات",
          body: "نسعى لضمان دقة وحداثة جميع المعلومات والمواصفات والأسعار الخاصة بالسيارات المعروضة في متجر السيارات الكهربائية (EV Shop). ومع ذلك، لا نضمن أن تكون أوصاف المنتجات أو أي محتوى آخر مكتملة أو موثوقة أو خالية من الأخطاء. تخضع جميع القوائم للبيع المسبق ومدى التوافر، ويُعد عرض السيارة دعوة للاستفسار وليس عرضاً ملزماً للبيع.",
        },
        {
          title: "5. روابط الأطراف الثالثة",
          body: "قد يحتوي موقعنا على روابط لمواقع أو خدمات تابعة لأطراف ثالثة لا تملكها أو تتحكم بها رالي موتورز جروب، مثل خرائط جوجل (Google Maps) لمعرفة الاتجاهات. ليس لدينا أي سيطرة ولا نتحمل أي مسؤولية عن محتوى أو سياسات الخصوصية أو ممارسات أي مواقع أو خدمات تابعة لأطراف ثالثة.",
        },
        {
          title: "6. إخلاء المسؤولية عن الضمانات",
          body: "يُقدم الموقع على أساس «كما هو» و«حسب التوافر». لا تقدم رالي موتورز جروب أي ضمانات، صريحة أو ضمنية، فيما يتعلق بتشغيل الموقع أو المعلومات أو المحتوى أو المواد المدرجة فيه. ولا نضمن خلو الموقع أو خوادمه أو رسائل البريد الإلكتروني المرسلة منا من الفيروسات أو المكونات الضارة الأخرى.",
        },
        {
          title: "7. تحديد المسؤولية",
          body: "لا تتحمل رالي موتورز جروب، ولا مديروها أو موظفوها أو شركاؤها أو وكلاؤها، بأي حال من الأحوال أي مسؤولية عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية ناتجة عن استخدامك للموقع أو عدم قدرتك على استخدامه.",
        },
        {
          title: "8. القانون الحاكم",
          body: "تخضع هذه الشروط وتُفسر وفقاً لقوانين جمهورية مصر العربية، بغض النظر عن قواعد تنازع القوانين.",
        },
        {
          title: "9. التعديلات على الشروط",
          body: "نحتفظ بالحق، وفقاً لتقديرنا المنفرد، في تعديل أو استبدال هذه الشروط في أي وقت. سنقوم بإخطارك بأي تغييرات عبر نشر الشروط الجديدة على هذه الصفحة وتحديث تاريخ «آخر تحديث».",
        },
        {
          title: "10. تواصل معنا",
          body: "إذا كانت لديك أي أسئلة حول شروط الاستخدام هذه، يمكنك التواصل معنا مباشرة عبر البريد الإلكتروني أو الهاتف أو واتساب أدناه.",
        },
      ]
    : [
        {
          title: "1. Agreement to Terms",
          body: "Welcome to Rally Motors Group. These Terms of Service ('Terms') govern your access to and use of our website, including any content, functionality, and services offered (the 'Site'). By accessing or using the Site, you agree to be bound by these Terms. If you do not agree to these Terms, you may not access or use the Site.",
        },
        {
          title: "2. Use of Our Website and Services",
          body: "You agree to use the Site for lawful purposes only. You may browse our content, explore our EV Shop listings, and use our inquiry forms for their intended purposes. You are prohibited from using the site to engage in any activity that could damage, disable, or impair the functionality or security of the Site.",
        },
        {
          title: "3. Intellectual Property Rights",
          body: "The Site and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design thereof) are owned by Rally Motors Group, its licensors, or other providers of such material and are protected by international copyright, trademark, and other intellectual property laws.",
        },
        {
          title: "4. Vehicle Listings and Information",
          body: "We strive to ensure that all information, specifications, and pricing for vehicles listed in our EV Shop are accurate and up-to-date. However, we do not warrant that product descriptions or other content are complete, reliable, or error-free. All listings are subject to prior sale and availability. A vehicle listing is an invitation to inquire and not a binding offer of sale.",
        },
        {
          title: "5. Third-Party Links",
          body: "Our Site may contain links to third-party websites or services that are not owned or controlled by Rally Motors Group, such as Google Maps for directions. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.",
        },
        {
          title: "6. Disclaimer of Warranties",
          body: "The Site is provided on an 'AS IS' and 'AS AVAILABLE' basis. Rally Motors Group makes no warranties, express or implied, regarding the operation of the site or the information, content, or materials included. We do not warrant that the Site, its servers, or e-mail sent from us are free of viruses or other harmful components.",
        },
        {
          title: "7. Limitation of Liability",
          body: "In no event shall Rally Motors Group, nor its directors, employees, partners, or agents, be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of, or inability to use, the Site.",
        },
        {
          title: "8. Governing Law",
          body: "These Terms shall be governed and construed in accordance with the laws of Egypt, without regard to its conflict of law provisions.",
        },
        {
          title: "9. Changes to Terms",
          body: "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page and updating the 'Last Updated' date.",
        },
        {
          title: "10. Contact Us",
          body: "If you have any questions about these Terms of Service, please contact Rally Motors Group directly using the channels below.",
        },
      ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 tech-grid-bg space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9]/15 px-3.5 py-1 text-xs font-extrabold text-[#0EA5E9]">
            <FileText className="h-3.5 w-3.5" />
            <span>{isAr ? "وثيقة قانونية" : "Legal Documentation"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
            {isAr ? "شروط الاستخدام" : "Terms of Service"}
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
            {isAr
              ? "آخر تحديث: ديسمبر 2026 · رالي موتورز جروب — مصر"
              : "Last Updated: December 2026 · Rally Motors Group — Egypt"}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 space-y-6 shadow-sm">
          {sections.map((sec) => (
            <section key={sec.title} className="space-y-2">
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {sec.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {sec.body}
              </p>
            </section>
          ))}

          <div className="pt-6 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-4 text-[#64748B] dark:text-[#94A3B8]">
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-1.5 font-bold hover:text-[#0EA5E9]"
              >
                <Mail className="h-4 w-4 text-[#0EA5E9]" />
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-bold hover:text-[#EF4444]"
              >
                <Phone className="h-4 w-4 text-[#EF4444]" />
                <span dir="ltr">{CONTACT_INFO.phone}</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold hover:text-emerald-500"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                <span>{isAr ? "واتساب" : "WhatsApp"}</span>
              </a>
            </div>
            <Link
              href="/privacy"
              className="inline-flex items-center gap-1.5 font-extrabold text-[#0EA5E9] hover:underline"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{isAr ? "سياسة الخصوصية" : "Privacy Policy"}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
