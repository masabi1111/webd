
import React from 'react';
import { Service, Project } from './types';

export const SERVICES: Service[] = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'تطوير المواقع',
    description: 'بناء مواقع وتطبيقات ويب حديثة وسريعة الاستجابة باستخدام أحدث التقنيات لضمان أداء متميز وتجربة مستخدم فريدة.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    title: 'تصميم واجهات المستخدم',
    description: 'تصميم واجهات مستخدم جذابة وسهلة الاستخدام تركز على تحقيق أفضل تجربة للمستخدم وتحويل الزوار إلى عملاء.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    title: 'متاجر إلكترونية',
    description: 'إنشاء متاجر إلكترونية متكاملة مع حلول دفع آمنة ولوحة تحكم سهلة لإدارة المنتجات والطلبات بكفاءة عالية.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: 'تحسين محركات البحث (SEO)',
    description: 'تحسين ترتيب موقعك في نتائج البحث لزيادة عدد الزوار وجذب المزيد من العملاء المحتملين بشكل طبيعي ومستدام.',
  },
];

export const PROJECTS: Project[] = [
  {
    imageUrl: 'https://picsum.photos/seed/project1/600/400',
    category: 'متجر إلكتروني',
    title: 'متجر الأزياء العصرية',
    description: 'متجر إلكتروني متكامل لبيع الملابس والإكسسوارات مع تصميم أنيق وتجربة تسوق سلسة.',
  },
  {
    imageUrl: 'https://picsum.photos/seed/project2/600/400',
    category: 'موقع تعريفي',
    title: 'شركة استشارات هندسية',
    description: 'موقع تعريفي احترافي يعرض خدمات الشركة ومشاريعها السابقة بطريقة جذابة ومنظمة.',
  },
  {
    imageUrl: 'https://picsum.photos/seed/project3/600/400',
    category: 'تطبيق ويب',
    title: 'منصة إدارة المهام',
    description: 'تطبيق ويب يساعد الفرق على تنظيم مهامهم ومتابعة تقدم المشاريع بكفاءة وفعالية.',
  },
  {
    imageUrl: 'https://picsum.photos/seed/project4/600/400',
    category: 'مدونة شخصية',
    title: 'مدونة للسفر والمغامرات',
    description: 'مدونة بتصميم فريد ومحتوى غني لعرض قصص السفر والمغامرات حول العالم.',
  },
  {
    imageUrl: 'https://picsum.photos/seed/project5/600/400',
    category: 'موقع عقاري',
    title: 'بوابة العقارات الفاخرة',
    description: 'موقع متخصص في عرض العقارات الفاخرة للبيع والإيجار مع نظام بحث متقدم وصور عالية الجودة.',
  },
  {
    imageUrl: 'https://picsum.photos/seed/project6/600/400',
    category: 'موقع تعليمي',
    title: 'منصة دورات أونلاين',
    description: 'منصة تعليمية توفر دورات تدريبية في مجالات متعددة مع نظام تفاعلي للطلاب والمعلمين.',
  },
];
