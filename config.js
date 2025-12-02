const SITE_CONFIG = {
    brandName: "Kraitt Clone",
    menu: [
        { name: "Inicio", link: "index.html" },
        {
            name: "Productos", type: "dropdown", items: [
                { name: "Diot 2025", link: "diot2025.html" },
                { name: "ADCOFI", link: "adcofi.html" },
                { name: "Validador", link: "validador.html" },
                { name: "Visor", link: "visor.html" },
                { name: "ERIC", link: "eric.html" },
                { name: "REX", link: "rex.html" }
            ]
        },
        {
            name: "Sistemas SFacil", type: "dropdown", items: [
                { name: "Factura Electrónica", link: "factura.html" },
                { name: "Contabilidad", link: "conta.html" },
                { name: "Nóminas", link: "nominas.html" }
            ]
        },
        { name: "Acerca de la IA", link: "ai-capsules.html", highlight: true }
    ],
    aiVideos: [
        { id: "vid-1", title: "Intro a la IA", url: "https://www.youtube.com/embed/2ePf9rue1Ao", desc: "Conceptos básicos y fundamentos de la Inteligencia Artificial." },
        { id: "vid-2", title: "Automatización", url: "https://www.youtube.com/embed/5NgNicANyqM", desc: "Cómo la IA mejora los procesos empresariales." },
        { id: "vid-3", title: "Machine Learning", url: "https://www.youtube.com/embed/ukzFI9rgwfU", desc: "Aprendizaje automático explicado de forma sencilla." },
        { id: "vid-4", title: "Futuro del Trabajo", url: "https://www.youtube.com/embed/ImpV70uLxyw", desc: "Impacto de la IA en el mercado laboral." }
    ],
    aiNews: [
        { id: "news-1", title: "Avances en GPT-5", image: "https://placehold.co/600x400/2563eb/ffffff?text=GPT-5", desc: "Se rumorea que el nuevo modelo tendrá capacidades de razonamiento superiores.", fullContent: "Los últimos informes sugieren que GPT-5 podría revolucionar la forma en que interactuamos con la IA, con una comprensión del contexto mucho más profunda y capacidades multimodales nativas." },
        { id: "news-2", title: "IA en la Medicina", image: "https://placehold.co/600x400/16a34a/ffffff?text=Medicina+IA", desc: "Nuevos algoritmos detectan enfermedades con mayor precisión.", fullContent: "Investigadores han desarrollado un algoritmo capaz de detectar signos tempranos de enfermedades neurodegenerativas a partir de escáneres oculares, superando a los métodos tradicionales." }
    ],
    aiInfographics: [
        { id: "info-1", title: "Historia de la IA", image: "https://placehold.co/600x800/9333ea/ffffff?text=Historia+IA", desc: "Línea de tiempo de los hitos más importantes.", fullContent: "Desde Turing hasta los LLMs modernos, esta infografía recorre los momentos clave que han definido el desarrollo de la inteligencia artificial." },
        { id: "info-2", title: "Tipos de Aprendizaje", image: "https://placehold.co/600x800/ea580c/ffffff?text=Tipos+ML", desc: "Diferencias entre supervisado, no supervisado y refuerzo.", fullContent: "Una guía visual para entender cómo aprenden las máquinas: Supervisado (con maestro), No Supervisado (descubriendo patrones) y Por Refuerzo (prueba y error)." }
    ]
};
