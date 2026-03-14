import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type Language = 'en' | 'tr';

type SkillGroup = {
  title: string;
  items: string[];
};

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
  achievements: string[];
};

type EducationItem = {
  degree: string;
  school: string;
  period: string;
  details: string;
};

type ProjectItem = {
  name: string;
  description: string;
  stack: string;
};

type ContactLink = {
  label: string;
  value: string;
  href?: string;
};

type MetricItem = {
  value: string;
  label: string;
};

type ProfileContent = {
  nav: {
    about: string;
    skills: string;
    experience: string;
    contact: string;
  };
  heroEyebrow: string;
  role: string;
  intro: string;
  heroPrimaryAction: string;
  heroSecondaryAction: string;
  quickSnapshotLabel: string;
  heroCardTitle: string;
  highlights: string[];
  metrics: MetricItem[];
  aboutLabel: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  skillsLabel: string;
  skillsTitle: string;
  skillGroups: SkillGroup[];
  experienceLabel: string;
  experienceTitle: string;
  experiences: ExperienceItem[];
  educationLabel: string;
  educationTitle: string;
  education: EducationItem[];
  highlightsLabel: string;
  projectsTitle: string;
  projects: ProjectItem[];
  contactLabel: string;
  contactTitle: string;
  contactIntro: string;
  contactLinks: ContactLink[];
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  readonly title = 'Ezgim Çelik';
  currentLanguage: Language = 'en';

  private readonly content: Record<Language, ProfileContent> = {
    en: {
      nav: {
        about: 'About',
        skills: 'Skills',
        experience: 'Experience',
        contact: 'Contact',
      },
      heroEyebrow: 'Personal Website / CV',
      role: 'Backend Developer | Principal / Senior Software Engineer',
      intro:
        'Software and computer engineer with 12 years of experience delivering monolith and microservice systems, leading digital transformation initiatives, and building reliable backend platforms end to end.',
      heroPrimaryAction: "Let's Connect",
      heroSecondaryAction: 'View Experience',
      quickSnapshotLabel: 'Quick Snapshot',
      heroCardTitle:
        'Designing scalable backend systems with strong architectural thinking and hands-on delivery.',
      highlights: [
        '12 years of professional software engineering experience',
        'Strong background in microservices, monolith modernization, and integrations',
        'Experienced in architecture decisions, delivery leadership, and backend platform design',
      ],
      metrics: [
        { value: '12+', label: 'Years in software engineering' },
        { value: '3', label: 'Major domains: commerce, fintech, and energy' },
        { value: 'End-to-End', label: 'Delivery across design, implementation, and leadership' },
      ],
      aboutLabel: 'About Me',
      aboutTitle: 'Backend engineering with delivery focus',
      aboutParagraphs: [
        'I am a backend-focused software engineer with deep experience in .NET, Go, Java Spring Boot, SQL, messaging systems, and distributed architecture. Across enterprise and product teams, I have built production systems that balance maintainability, performance, and business impact.',
        'My background spans technical leadership, team guidance, software architecture, and implementation across commerce, fintech, customer platforms, and energy-sector projects. I also hold a thesis-based master degree in Informatics and communicate fluently in English.',
      ],
      skillsLabel: 'Skills',
      skillsTitle: 'Backend stack, platforms, and architecture',
      skillGroups: [
        {
          title: 'Backend Technologies',
          items: ['.NET / .NET Core', 'Go', 'Java Spring Boot', 'Python', 'SQL', 'SAP ABAP'],
        },
        {
          title: 'Data, Messaging, and Platforms',
          items: [
            'MS SQL',
            'PostgreSQL',
            'Redis',
            'Kafka',
            'RabbitMQ',
            'ElasticSearch',
            'Azure Service Bus',
            'Docker',
            'Kubernetes',
            'Azure',
          ],
        },
        {
          title: 'Architecture and Delivery',
          items: [
            'Microservices',
            'CQRS',
            'Domain Driven Design',
            'Event Driven Architecture',
            'Clean Architecture',
            'Onion Architecture',
            'REST',
            'GraphQL',
            'gRPC',
            'CI/CD',
            'SOLID',
            'Unit Testing',
          ],
        },
      ],
      experienceLabel: 'Experience',
      experienceTitle: 'Selected roles across product and enterprise teams',
      experiences: [
        {
          role: 'Software Engineer',
          company: 'Arabam.com',
          period: 'September 2025 - Present',
          summary:
            'Currently contributing backend engineering experience in a high-scale product environment, building on a long track record of distributed systems and digital transformation delivery.',
          achievements: [
            'Continuing to focus on scalable backend engineering and system design',
            'Bringing senior-level experience in architecture, implementation, and delivery',
            'Applying product and platform knowledge gained across fintech, commerce, and enterprise systems',
          ],
        },
        {
          role: 'Principal / Senior Software Engineer',
          company: 'Hepsiburada / Hepsipay',
          period: 'June 2024 - June 2025',
          summary:
            'Worked as an outsource principal software engineer on financial and operational backend services.',
          achievements: [
            'Built services for hepsikredi, including call-center service mesh on .NET Core 8',
            'Developed fraud backoffice APIs with Go, Fiber, and Gorm',
            'Worked on hepsifinans cron jobs, deploy tooling, and blacklist-related services with Go and Kubernetes clients',
          ],
        },
        {
          role: 'Senior Software Engineer',
          company: 'Tıkla Gelsin',
          period: 'April 2024 - June 2024',
          summary:
            'Contributed to the B2B team, delivering microservice features on Azure-based .NET Core platforms.',
          achievements: [
            'Developed B2B microservice features in a short but high-impact period',
            'Worked on backend services running in Azure environments',
            'Focused on feature delivery for business-facing systems',
          ],
        },
        {
          role: 'Senior Software Engineer',
          company: 'Dominos',
          period: 'February 2022 - April 2024',
          summary:
            'Played a key role in digital transformation while enhancing legacy systems and modernizing core order and campaign capabilities.',
          achievements: [
            'Migrated legacy order and campaign systems toward microservice-based solutions',
            'Contributed to campaign, notification, online ordering, and NPS-related services',
            'Made architectural decisions for backend evolution and feature delivery',
          ],
        },
        {
          role: 'Software Support & Implementation Team Lead',
          company: 'Alterna Cx',
          period: 'August 2021 - March 2022',
          summary:
            'Led support and implementation teams while delivering customer-specific backend customizations for insurance and banking clients.',
          achievements: [
            'Managed both support and implementation responsibilities',
            'Built custom product enhancements using .NET Core, Azure, Redis, and MS SQL',
            'Worked heavily with stored procedures and backend architecture concerns',
          ],
        },
        {
          role: 'Research & Development Manager / Software Development Team Lead / Senior Software Engineer',
          company: 'AKEDAŞ',
          period: 'May 2014 - August 2021',
          summary:
            'Progressed through senior engineering and leadership roles, delivering enterprise applications, integrations, and R&D initiatives across multiple platforms.',
          achievements: [
            'Led projects using .NET Core, PL/SQL, HANA, MS SQL, Angular, Xamarin.Forms, Redis, MongoDB, and SAP ABAP',
            'Managed technical leadership, team growth, deadlines, and communication with institutional and technology partners',
            'Delivered integration projects with TEDAŞ, EPİAŞ, E-Devlet, EPDK, SAP, and internal business systems',
          ],
        },
      ],
      educationLabel: 'Education',
      educationTitle: 'Learning foundation',
      education: [
        {
          degree: 'Thesis Master Degree in Informatics',
          school: 'KSU (Kahramanmaraş Sütçü İmam University)',
          period: '2018 - 2021',
          details:
            'Completed a thesis-based master program in Informatics, supporting advanced technical and research-oriented thinking.',
        },
        {
          degree: 'B.Sc. in Computer Engineering',
          school: 'Süleyman Demirel University, Faculty of Engineering',
          period: '2009 - 2013',
          details:
            'Built the academic foundation for software engineering, backend development, and systems thinking.',
        },
      ],
      highlightsLabel: 'Highlights',
      projectsTitle: 'Backend work themes',
      projects: [
        {
          name: 'Financial Services and Internal Platforms',
          description:
            'Delivered backend services for finance-related products, including fraud backoffice APIs, call-center mesh services, cron jobs, and deployment tooling.',
          stack: '.NET Core 8, Go, Fiber, Gorm, Kubernetes',
        },
        {
          name: 'Digital Transformation in Commerce',
          description:
            'Helped modernize legacy order and campaign systems by moving capabilities toward service-based architectures and designing sustainable backend flows.',
          stack: 'Microservices, REST APIs, Notification Services, Legacy Modernization',
        },
        {
          name: 'Enterprise Integration and R&D Delivery',
          description:
            'Led and delivered integration-heavy systems involving SAP, public institutions, internal business workflows, and cross-team technical coordination.',
          stack: '.NET Core, SAP ABAP, MS SQL, HANA, Angular, Xamarin.Forms',
        },
      ],
      contactLabel: 'Contact',
      contactTitle: 'Get in touch',
      contactIntro:
        'I am open to discussing backend engineering, architecture, leadership, and transformation-focused software projects.',
      contactLinks: [
        {
          label: 'Email',
          value: 'ezgimc@gmail.com',
          href: 'mailto:ezgimc@gmail.com',
        },
        {
          label: 'Phone',
          value: '0536 206 60 25',
          href: 'tel:+905362066025',
        },
        {
          label: 'Location',
          value: 'Kahramanmaraş, Türkiye',
        },
      ],
    },
    tr: {
      nav: {
        about: 'Hakkımda',
        skills: 'Yetenekler',
        experience: 'Deneyim',
        contact: 'İletişim',
      },
      heroEyebrow: 'Kişisel Web Sitesi / Özgeçmiş',
      role: 'Backend Developer | Principal / Senior Software Engineer',
      intro:
        'Monolit ve mikroservis sistemleri uçtan uca teslim eden, dijital dönüşüm projelerine liderlik eden ve güvenilir backend platformları geliştiren 12 yıllık deneyime sahip bir yazılım ve bilgisayar mühendisiyim.',
      heroPrimaryAction: 'İletişime Geç',
      heroSecondaryAction: 'Deneyimi Gör',
      quickSnapshotLabel: 'Hızlı Özet',
      heroCardTitle:
        'Güçlü mimari bakış açısı ve uygulama deneyimiyle ölçeklenebilir backend sistemleri tasarlıyorum.',
      highlights: [
        'Profesyonel yazılım mühendisliğinde 12 yıllık deneyim',
        'Mikroservisler, monolit modernizasyonu ve entegrasyonlarda güçlü bir geçmiş',
        'Mimari kararlar, teslim süreçleri ve backend platform tasarımında deneyim',
      ],
      metrics: [
        { value: '12+', label: 'Yıllık yazılım mühendisliği deneyimi' },
        { value: '3', label: 'Ana alan: e-ticaret, fintech ve enerji' },
        { value: 'Uçtan Uca', label: 'Tasarım, geliştirme ve teknik liderlik teslimi' },
      ],
      aboutLabel: 'Hakkımda',
      aboutTitle: 'Teslimat odaklı backend mühendisliği',
      aboutParagraphs: [
        '.NET, Go, Java Spring Boot, SQL, mesajlaşma sistemleri ve dağıtık mimariler konusunda derin deneyime sahip backend odaklı bir yazılım mühendisiyim. Kurumsal ve ürün ekiplerinde, sürdürülebilirlik, performans ve iş değeri dengesini kuran üretim sistemleri geliştirdim.',
        'Geçmişim; teknik liderlik, ekip yönlendirme, yazılım mimarisi ve uygulama geliştirmeyi kapsıyor. E-ticaret, fintech, müşteri platformları ve enerji sektöründeki projelerde görev aldım. Ayrıca tezli Bilişim yüksek lisans derecesine sahibim ve İngilizceyi akıcı şekilde kullanabiliyorum.',
      ],
      skillsLabel: 'Yetenekler',
      skillsTitle: 'Backend teknolojileri, platformlar ve mimari yaklaşım',
      skillGroups: [
        {
          title: 'Backend Teknolojileri',
          items: ['.NET / .NET Core', 'Go', 'Java Spring Boot', 'Python', 'SQL', 'SAP ABAP'],
        },
        {
          title: 'Veri, Mesajlaşma ve Platformlar',
          items: [
            'MS SQL',
            'PostgreSQL',
            'Redis',
            'Kafka',
            'RabbitMQ',
            'ElasticSearch',
            'Azure Service Bus',
            'Docker',
            'Kubernetes',
            'Azure',
          ],
        },
        {
          title: 'Mimari ve Teslim Süreci',
          items: [
            'Microservices',
            'CQRS',
            'Domain Driven Design',
            'Event Driven Architecture',
            'Clean Architecture',
            'Onion Architecture',
            'REST',
            'GraphQL',
            'gRPC',
            'CI/CD',
            'SOLID',
            'Unit Testing',
          ],
        },
      ],
      experienceLabel: 'Deneyim',
      experienceTitle: 'Ürün ve kurumsal ekiplerde öne çıkan roller',
      experiences: [
        {
          role: 'Software Engineer',
          company: 'Arabam.com',
          period: 'Eylül 2025 - Günümüz',
          summary:
            'Büyük ölçekli bir ürün ortamında backend mühendisliği katkısı sunuyor, dağıtık sistemler ve dijital dönüşüm alanındaki uzun yıllara dayanan deneyimimi uyguluyorum.',
          achievements: [
            'Ölçeklenebilir backend mühendisliği ve sistem tasarımına odaklanmaya devam ediyorum',
            'Mimari, uygulama ve teslim süreçlerinde kıdemli mühendislik deneyimi sunuyorum',
            'Fintech, e-ticaret ve kurumsal sistemlerden gelen ürün ve platform bilgisini kullanıyorum',
          ],
        },
        {
          role: 'Principal / Senior Software Engineer',
          company: 'Hepsiburada / Hepsipay',
          period: 'Haziran 2024 - Haziran 2025',
          summary:
            'Finansal ve operasyonel backend servislerinde outsource principal software engineer olarak görev aldım.',
          achievements: [
            'hepsikredi için .NET Core 8 üzerinde call-center service mesh çözümleri geliştirdim',
            'Go, Fiber ve Gorm kullanarak fraud backoffice API servisleri geliştirdim',
            'hepsifinans cronjob, deploy araçları ve blacklist ilişkili servislerde Go ve Kubernetes client kullandım',
          ],
        },
        {
          role: 'Senior Software Engineer',
          company: 'Tıkla Gelsin',
          period: 'Nisan 2024 - Haziran 2024',
          summary:
            'B2B takımında Azure tabanlı .NET Core platformlarında mikroservis özellikleri geliştirdim.',
          achievements: [
            'Kısa sürede etkili B2B mikroservis özellikleri teslim ettim',
            'Azure ortamlarında çalışan backend servisleri üzerinde çalıştım',
            'İş odaklı sistemlerde özellik geliştirmeye yoğunlaştım',
          ],
        },
        {
          role: 'Senior Software Engineer',
          company: 'Dominos',
          period: 'Şubat 2022 - Nisan 2024',
          summary:
            'Dijital dönüşüm projesinde görev alırken legacy sistemleri geliştirdim ve sipariş ile kampanya yeteneklerinin modernizasyonuna katkı sundum.',
          achievements: [
            'Legacy sipariş ve kampanya sistemlerini mikroservis tabanlı çözümlere taşıma çalışmalarına katkı verdim',
            'Kampanya, bildirim, online sipariş ve NPS entegrasyonu alanlarında servisler geliştirdim',
            'Backend evrimi ve özellik teslimi için mimari kararlar aldım',
          ],
        },
        {
          role: 'Software Support & Implementation Team Lead',
          company: 'Alterna Cx',
          period: 'Ağustos 2021 - Mart 2022',
          summary:
            'Sigorta ve bankacılık müşterileri için backend özelleştirmeleri teslim ederken destek ve implementasyon ekiplerini yönettim.',
          achievements: [
            'Hem destek hem implementasyon sorumluluklarını yönettim',
            '.NET Core, Azure, Redis ve MS SQL ile müşteri odaklı ürün geliştirmeleri yaptım',
            'Stored procedure yoğun yapılarda backend mimarisi konularında çalıştım',
          ],
        },
        {
          role: 'Research & Development Manager / Software Development Team Lead / Senior Software Engineer',
          company: 'AKEDAŞ',
          period: 'Mayıs 2014 - Ağustos 2021',
          summary:
            'Kıdemli mühendislikten liderliğe uzanan görevlerde, kurumsal uygulamalar, entegrasyonlar ve Ar-Ge girişimlerinin tesliminde aktif rol aldım.',
          achievements: [
            '.NET Core, PL/SQL, HANA, MS SQL, Angular, Xamarin.Forms, Redis, MongoDB ve SAP ABAP ile projeler yönettim',
            'Teknik liderlik, ekip gelişimi, teslim tarihleri ve kurumsal paydaş iletişimini yönettim',
            'TEDAŞ, EPİAŞ, E-Devlet, EPDK, SAP ve iç iş süreçlerine yönelik entegrasyon projeleri teslim ettim',
          ],
        },
      ],
      educationLabel: 'Eğitim',
      educationTitle: 'Akademik temel',
      education: [
        {
          degree: 'Bilişim Alanında Tezli Yüksek Lisans',
          school: 'KSÜ (Kahramanmaraş Sütçü İmam Üniversitesi)',
          period: '2018 - 2021',
          details:
            'İleri düzey teknik ve araştırma odaklı düşünceyi destekleyen tezli yüksek lisans programını tamamladım.',
        },
        {
          degree: 'Bilgisayar Mühendisliği Lisans',
          school: 'Süleyman Demirel Üniversitesi, Mühendislik Fakültesi',
          period: '2009 - 2013',
          details:
            'Yazılım mühendisliği, backend geliştirme ve sistem düşüncesi için akademik temel oluşturdum.',
        },
      ],
      highlightsLabel: 'Öne Çıkanlar',
      projectsTitle: 'Backend çalışma başlıkları',
      projects: [
        {
          name: 'Finansal Servisler ve İç Platformlar',
          description:
            'Fraud backoffice API’leri, call-center mesh servisleri, cronjob süreçleri ve deploy araçları dahil olmak üzere finans odaklı backend servisleri geliştirdim.',
          stack: '.NET Core 8, Go, Fiber, Gorm, Kubernetes',
        },
        {
          name: 'E-Ticarette Dijital Dönüşüm',
          description:
            'Legacy sipariş ve kampanya sistemlerini servis tabanlı mimarilere doğru dönüştürmeye yardımcı oldum ve sürdürülebilir backend akışları tasarladım.',
          stack: 'Microservices, REST API, Notification Services, Legacy Modernization',
        },
        {
          name: 'Kurumsal Entegrasyon ve Ar-Ge Teslimi',
          description:
            'SAP, kamu kurumları, iç iş akışları ve ekipler arası teknik koordinasyon içeren entegrasyon ağırlıklı sistemleri yönettim ve teslim ettim.',
          stack: '.NET Core, SAP ABAP, MS SQL, HANA, Angular, Xamarin.Forms',
        },
      ],
      contactLabel: 'İletişim',
      contactTitle: 'İletişime geçin',
      contactIntro:
        'Backend mühendisliği, yazılım mimarisi, teknik liderlik ve dönüşüm odaklı projeler hakkında görüşmeye açığım.',
      contactLinks: [
        {
          label: 'E-posta',
          value: 'ezgimc@gmail.com',
          href: 'mailto:ezgimc@gmail.com',
        },
        {
          label: 'Telefon',
          value: '0536 206 60 25',
          href: 'tel:+905362066025',
        },
        {
          label: 'Konum',
          value: 'Kahramanmaraş, Türkiye',
        },
      ],
    },
  };

  get profile(): ProfileContent {
    return this.content[this.currentLanguage];
  }

  setLanguage(language: Language): void {
    this.currentLanguage = language;
  }
}
