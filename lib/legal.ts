import type { Lang } from './i18n';

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  compact?: boolean;
}

export interface LegalCopy {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  titleEm: string;
  intro: string;
  updatedLabel: string;
  updated: string;
  tocLabel: string;
  sections: LegalSection[];
  contactTitle: string;
  contactText: string;
  contactEmail: string;
  backHome: string;
}

export const LEGAL: Record<Lang, LegalCopy> = {
  es: {
    metaTitle: 'Términos, privacidad, cookies y accesibilidad — X Linux',
    metaDescription:
      'Información legal del portal de X Linux: condiciones de uso, privacidad, cookies, licencias del software y accesibilidad.',
    kicker: 'X LINUX — INFORMACIÓN LEGAL',
    title: 'Términos, privacidad,',
    titleEm: 'cookies y accesibilidad',
    intro:
      'X Linux es un proyecto abierto basado en Arch Linux, con instalador por scripts, generaciones arrancables y tooling de paquetes propio. Este portal reúne la landing, la documentación y las descargas del proyecto. Aquí se explica cómo funciona el sitio, qué datos usa (muy pocos) y cómo puede usarse la documentación y el software.',
    updatedLabel: 'Última actualización',
    updated: '22 de diciembre de 2026',
    tocLabel: 'Contenido',
    sections: [
      {
        id: 'terms',
        number: '01',
        title: 'Condiciones de uso',
        paragraphs: [
          'Este sitio es el portal de documentación y descargas del proyecto X Linux. Reúne guías de la distro, WSL, aprovisionamiento, empaquetado, kernels y el repositorio de paquetes. Al entrar y navegar por él aceptas estas condiciones tal como están escritas; si algo no encaja contigo, puedes simplemente no usarlo.',
          'Puedes leer, explorar y enlazar la documentación con libertad. Solo te pido que la uses con respeto y de forma lícita: sin intentar dañar el sitio, saturarlo o acceder a zonas que no te correspondan.',
          'El contenido puede cambiar cuando haga falta: la documentación se actualiza a medida que avanzan los repositorios, los kernels y las releases. Los cambios se aplican desde el momento en que se publican.',
          'Los enlaces a GitHub, SourceForge, repositorios de paquetes y otros sitios externos son referencias para descargar software o ampliar información. No controlo esos sitios y no puedo responder por su contenido, sus políticas o su disponibilidad. Tampoco puedo garantizar que el portal esté siempre disponible; puede haber pausas por mantenimiento o por causas ajenas al proyecto.'
        ],
        bullets: [
          'Evita usar el sitio para actividades ilícitas o que perjudiquen a otras personas.',
          'No introduzcas código dañino, automatizaciones abusivas ni intentes romper la seguridad.',
          'Respeta los derechos de autor, las marcas y las licencias de cada repositorio y paquete.'
        ]
      },
      {
        id: 'privacy',
        number: '02',
        title: 'Privacidad',
        paragraphs: [
          'Este portal no recoge datos personales de quienes lo visitan. No hay formularios, cuentas, boletines, analítica ni publicidad, así que no hay datos que guardar, vender ni compartir.',
          'Tampoco se crean perfiles ni se toman decisiones automáticas sobre ti. El sitio no está pensado para menores de edad.',
          'La web es una exportación estática de Next.js, sin base de datos ni servidor propio de aplicación. El proveedor de alojamiento (Hostinger) puede generar registros técnicos de acceso —por ejemplo, dirección IP, fecha y hora, navegador y página solicitada— por seguridad y funcionamiento del servicio. No los uso para identificarte ni los cruzo con otra información.',
          'Para que la visita sea más cómoda, tu navegador guarda localmente una preferencia técnica: el tema (claro u oscuro). Es información que se queda en tu dispositivo, no se envía a mis servidores y puedes borrarla cuando quieras desde el navegador.',
          'Aunque no trato datos personales, si tienes cualquier duda o quieres ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación o portabilidad, puedes escribirme a x@xscriptor.com o abrir un issue en github.com/equislinux. También puedes acudir a la Agencia Española de Protección de Datos (AEPD).'
        ],
        bullets: [
          'theme: recuerda si prefieres el tema claro u oscuro.'
        ]
      },
      {
        id: 'cookies',
        number: '03',
        title: 'Cookies',
        paragraphs: [
          'Este portal no usa cookies: ni propias ni de terceros, ni técnicas, ni analíticas, ni publicitarias. Por eso no verás un banner pidiéndote permiso.',
          'Tampoco hay rastreadores ni píxeles de redes sociales.',
          'El almacenamiento local técnico del que hablo en la política de privacidad (el tema) sirve solo para recordar tu preferencia de interfaz. No es una cookie y no se utiliza para identificarte, seguirte ni elaborar perfiles. La Guía sobre el uso de las cookies de la AEPD (mayo de 2024) incluye las cookies de personalización de la interfaz entre las exceptuadas del consentimiento, y aquí ni siquiera usamos cookies.',
          'Si algún día se incorporan cookies o tecnologías equivalentes, se actualizará esta página y se pedirá tu consentimiento cuando sea necesario.'
        ],
        bullets: [
          'Puedes bloquear o borrar el almacenamiento local desde la configuración de tu navegador; el portal seguirá funcionando con normalidad.'
        ]
      },
      {
        id: 'software',
        number: '04',
        title: 'Software, licencias y responsabilidad',
        paragraphs: [
          'X Linux es software libre. El código de este portal se publica bajo GPL-3.0 y cada repositorio del proyecto —distro, kernels, tooling de paquetes, scripts y utilidades— se rige por la licencia que figure en su propio repositorio. Esa licencia es la que manda: si hay alguna diferencia con lo que lees aquí, prevalece la del proyecto, así que merece la pena mirar su archivo LICENSE y su documentación.',
          'Los kernels linux-x y linux-x-mainline son paquetes downstream construidos a partir de las recetas de Arch Linux y AUR, publicados en repositorios firmados. X Linux no está afiliado a Arch Linux, al proyecto Linux ni a los proveedores de paquetes o servicios mencionados; sus marcas y nombres pertenecen a sus respectivos titulares.',
          'El proyecto está en desarrollo y muchos componentes son experimentales o cambian con frecuencia. No conviene usarlo en producción crítica, sistemas de seguridad, dispositivos médicos ni en situaciones donde un fallo pudiera hacer daño. La documentación y el software se ofrecen «tal cual» y «según disponibilidad», sin garantías de que funcionen perfectamente, sean seguros o sirvan para un fin concreto.',
          'Hasta donde permite la ley, no me hago responsable de daños directos o indirectos, pérdida de datos, lucro cesante, interrupciones del servicio o daños en equipos derivados del uso del software o de la documentación. Esto no afecta a los derechos que la ley reconozca con carácter obligatorio ni a responsabilidades que no puedan excluirse legalmente.',
          'La idea del proyecto es compartir conocimiento y contribuir al ecosistema open source; cualquier uso distinto es responsabilidad de quien lo hace. Las sugerencias, issues y contribuciones son bienvenidas en los repositorios de la organización.'
        ]
      },
      {
        id: 'ai',
        number: '05',
        title: 'Asistencia de IA',
        compact: true,
        paragraphs: [
          'Algunas partes del código de este proyecto web pueden haberse generado o revisado con asistencia de inteligencia artificial. La revisión y el mantenimiento corresponden a Xscriptor.'
        ]
      },
      {
        id: 'accessibility',
        number: '06',
        title: 'Accesibilidad y usabilidad',
        paragraphs: [
          'Procuro que este portal sea claro, legible y fácil de usar: estructura semántica, navegación con teclado, foco visible, contraste cuidado, diseño adaptable a distintos tamaños de pantalla y tipografía legible. Las escenas 3D de la landing y de las secciones interactivas tienen alternativa DOM estática, controles accesibles por teclado y una ruta para quien prefiere movimiento reducido.',
          'Sobre la normativa española: el Real Decreto 1112/2018, que traspone la Directiva (UE) 2016/2102, se dirige a los sitios web y aplicaciones del sector público. La Ley 11/2023, que traspone la Directiva (UE) 2019/882 (European Accessibility Act), se aplica a determinados productos y servicios de consumo —como comercio electrónico, banca, transporte, libros digitales o servicios de comunicación— y contempla además la exención de las microempresas y la carga desproporcionada.',
          'Este portal es la documentación y la página de descargas de un proyecto de código abierto: no vende productos ni servicios, no tiene tienda ni pagos y no presta servicios esenciales. Por eso no parece encontrarse dentro del ámbito esperado de esas obligaciones formales. Aun así, me tomo la accesibilidad como una buena práctica y sigo las pautas WCAG 2.2 AA en la medida razonable.',
          'Si encuentras alguna barrera de accesibilidad o algo que resulte incómodo de usar, te agradecería que me lo contaras en x@xscriptor.com o abrieras un issue en github.com/equislinux. Lo revisaré con calma e intentaré mejorarlo.'
        ],
        bullets: [
          'Estructura semántica, enlace para saltar al contenido principal y foco visible.',
          'Tema claro y oscuro persistentes, con contraste cuidado.',
          'Escenas 3D con alternativa estática, control por teclado y respeto por el movimiento reducido.'
        ]
      },
      {
        id: 'law',
        number: '07',
        title: 'Ley aplicable y contacto',
        paragraphs: [
          'Estas condiciones se rigen por la legislación española. Si surgiera alguna controversia, se someterá a los juzgados y tribunales que resulten competentes según la normativa aplicable, sin perjuicio de los fueros que protejan a las personas consumidoras.',
          'Si tienes cualquier duda sobre este texto, sobre privacidad, cookies, licencias o accesibilidad, escríbeme a x@xscriptor.com y te respondo lo antes posible. El código y las guías viven también en github.com/equislinux.'
        ]
      }
    ],
    contactTitle: 'Contacto',
    contactText: 'Para dudas legales, de privacidad, licencias o accesibilidad:',
    contactEmail: 'x@xscriptor.com',
    backHome: 'Volver al inicio'
  },
  en: {
    metaTitle: 'Terms, privacy, cookies & accessibility — X Linux',
    metaDescription:
      'Legal information for the X Linux portal: terms of use, privacy, cookies, software licences and accessibility.',
    kicker: 'X LINUX — LEGAL INFORMATION',
    title: 'Terms, privacy,',
    titleEm: 'cookies & accessibility',
    intro:
      'X Linux is an open project based on Arch Linux, with a script-driven installer, bootable generations and its own package tooling. This portal gathers the landing page, documentation and downloads for the project. Here you can read how the site works, what data it uses (very little) and how the documentation and software may be used.',
    updatedLabel: 'Last updated',
    updated: 'December 22, 2026',
    tocLabel: 'Contents',
    sections: [
      {
        id: 'terms',
        number: '01',
        title: 'Terms of use',
        paragraphs: [
          'This site is the documentation and downloads portal of the X Linux project. It gathers guides for the distro, WSL, provisioning, packaging, kernels and the package repository. By visiting and browsing it you accept these terms as written; if something doesn\'t sit right with you, you\'re free to simply not use it.',
          'You can read, explore and link to the documentation freely. I only ask that you use it respectfully and lawfully: without trying to damage the site, overload it or access areas that aren\'t meant for you.',
          'Content may change whenever needed: documentation is updated as repositories, kernels and releases move forward. Changes apply from the moment they are published.',
          'Links to GitHub, SourceForge, package repositories and other external sites are references for downloading software or further reading. I don\'t control those sites and can\'t be responsible for their content, policies or availability. I can\'t guarantee the portal will always be online either; there may be maintenance breaks or reasons beyond the project\'s control.'
        ],
        bullets: [
          'Please don\'t use the site for unlawful activities or to harm others.',
          'Avoid introducing harmful code, abusive automation or attempting to break security.',
          'Respect copyright, trademarks and the licences of each repository and package.'
        ]
      },
      {
        id: 'privacy',
        number: '02',
        title: 'Privacy',
        paragraphs: [
          'This portal doesn\'t collect personal data from visitors. There are no forms, accounts, newsletters, analytics or advertising, so there\'s no data to store, sell or share.',
          'No profiles are built and no automated decisions are made about you. The site isn\'t aimed at minors.',
          'The site is a static Next.js export, with no database or application server of its own. The hosting provider (Hostinger) may create technical access logs — IP address, date and time, browser and requested page, for example — for the security and operation of the service. I don\'t use them to identify you or cross-reference them with other information.',
          'To make your visit more comfortable, your browser stores a single technical preference locally: the theme (light or dark). That information stays on your device, isn\'t sent to my servers, and you can clear it from your browser whenever you like.',
          'Although I don\'t process personal data, if you have any questions or want to exercise your rights of access, rectification, erasure, objection, restriction or portability, you can email me at x@xscriptor.com or open an issue at github.com/equislinux. You can also contact the Spanish Data Protection Agency (AEPD).'
        ],
        bullets: [
          'theme: remembers whether you prefer light or dark theme.'
        ]
      },
      {
        id: 'cookies',
        number: '03',
        title: 'Cookies',
        paragraphs: [
          'This portal uses no cookies: none of our own, none from third parties, whether technical, analytical or advertising. That\'s why you won\'t see a banner asking for permission.',
          'There are no trackers or social media pixels either.',
          'The technical local storage mentioned in the privacy section (the theme) is only there to remember your interface preference. It isn\'t a cookie and isn\'t used to identify, track or profile you. The Spanish AEPD\'s Cookie Guide (May 2024) treats interface personalisation cookies as exempt from consent, and we don\'t even use cookies here.',
          'If cookies or equivalent technologies are ever added, this page will be updated and your consent will be requested where required.'
        ],
        bullets: [
          'You can block or clear local storage in your browser settings; the portal will continue to work normally.'
        ]
      },
      {
        id: 'software',
        number: '04',
        title: 'Software, licences and liability',
        paragraphs: [
          'X Linux is free software. The code of this portal is published under GPL-3.0, and every repository in the project — distro, kernels, package tooling, scripts and utilities — follows the licence stated in its own repository. That licence takes precedence: if anything here differs from it, the project\'s licence wins, so it\'s worth checking its LICENSE file and documentation.',
          'The linux-x and linux-x-mainline kernels are downstream packages built from Arch Linux and AUR recipes and published to signed repositories. X Linux is not affiliated with Arch Linux, the Linux project or the package providers or services mentioned; their trademarks and names belong to their respective owners.',
          'The project is under development and many components are experimental or change often. It isn\'t intended for critical production, security systems, medical devices or situations where a failure could cause damage. The documentation and software are provided “as is” and “as available”, without guarantees that they will work perfectly, be secure or suit a particular purpose.',
          'As far as the law allows, I\'m not liable for direct or indirect damage, data loss, lost profits, service interruptions or equipment damage resulting from use of the software or documentation. This doesn\'t affect rights granted by mandatory law or liabilities that cannot legally be excluded.',
          'The aim of the project is to share knowledge and contribute to the open-source ecosystem; any other use is at the user\'s own risk. Suggestions, issues and contributions are welcome in the organization\'s repositories.'
        ]
      },
      {
        id: 'ai',
        number: '05',
        title: 'AI assistance',
        compact: true,
        paragraphs: [
          "Some parts of this web project's code may have been generated or reviewed with AI assistance. Review and maintenance are handled by Xscriptor."
        ]
      },
      {
        id: 'accessibility',
        number: '06',
        title: 'Accessibility and usability',
        paragraphs: [
          'I try to keep this portal clear, legible and easy to use: semantic structure, keyboard navigation, visible focus, careful contrast, responsive layout and readable typography. The 3D scenes on the landing page and interactive sections have a static DOM fallback, keyboard-accessible controls and a path for those who prefer reduced motion.',
          'On Spanish law: Royal Decree 1112/2018, which transposes Directive (EU) 2016/2102, applies to public-sector websites and apps. Law 11/2023, which transposes Directive (EU) 2019/882 (European Accessibility Act), applies to certain consumer products and services —such as e-commerce, banking, transport, e-books or communication services— and also provides for the microenterprise exemption and disproportionate burden.',
          'This portal is the documentation and download page of an open-source project: it doesn\'t sell products or services, has no shop or payments and doesn\'t provide essential services. It therefore does not appear to fall within the expected scope of those formal obligations. Even so, I treat accessibility as good practice and follow WCAG 2.2 AA guidelines as far as is reasonable.',
          'If you find any accessibility barrier or anything awkward to use, I\'d appreciate it if you told me at x@xscriptor.com or opened an issue at github.com/equislinux. I\'ll review it carefully and try to improve it.'
        ],
        bullets: [
          'Semantic structure, a skip-to-content link and visible focus.',
          'Persistent light and dark themes with careful contrast.',
          '3D scenes with a static fallback, keyboard control and respect for reduced motion.'
        ]
      },
      {
        id: 'law',
        number: '07',
        title: 'Applicable law and contact',
        paragraphs: [
          'These terms are governed by Spanish law. Any dispute will be submitted to the courts and tribunals with jurisdiction under applicable law, without prejudice to the forum that protects consumers.',
          'If you have any questions about this text, privacy, cookies, licences or accessibility, email me at x@xscriptor.com and I\'ll reply as soon as possible. The code and guides also live at github.com/equislinux.'
        ]
      }
    ],
    contactTitle: 'Contact',
    contactText: 'For legal, privacy, licence or accessibility questions:',
    contactEmail: 'x@xscriptor.com',
    backHome: 'Back to home'
  }
};
