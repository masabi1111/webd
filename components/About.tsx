
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-800">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/3">
          <img src="https://picsum.photos/seed/avatar/500/500" alt="أبو نواف" className="rounded-full shadow-2xl mx-auto border-4 border-teal-500" />
        </div>
        <div className="md:w-2/3 text-center md:text-right">
          <h2 className="text-4xl font-extrabold text-white">عن أبو نواف</h2>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            مطور ومصمم ويب شغوف بالتقنية والإبداع. أمتلك خبرة في بناء حلول ويب مخصصة للشركات والأفراد، مع التركيز على تقديم منتجات عالية الجودة تلبي تطلعات العملاء وتتجاوزها. أؤمن بأن الموقع الإلكتروني الناجح هو الذي يجمع بين التصميم الجذاب، تجربة المستخدم السلسة، والأداء القوي.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
