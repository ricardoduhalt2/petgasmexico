// Translations for the website
console.log('Loading translations...');

// Asegurarse de que window.translations existe
if (!window.translations) {
    window.translations = {};
}

// Inicializar las traducciones solo si no existen ya
if (!window.translations._initialized) {
    const translations = {
    es: {
        // Meta tags
        'meta.title': 'PETGAS México - Transformando Residuos en Energía',
        'meta.description': 'Transformamos residuos plásticos en energía limpia mediante tecnologías innovadoras de pirólisis. Soluciones sostenibles para un futuro más verde.',
        
        // Navegación
        'nav.inicio': 'Inicio',
        'nav.equipo': 'Equipo',
        'nav.maquinas': 'Máquinas',
        'nav.combustibles': 'Combustibles',
        'nav.creditos': 'Créditos Plásticos',
        'nav.contacto': 'Contacto',
        'logo.alt': 'Logo de PETGAS',
        
        // Sección Hero
        'hero.title': 'ENERGIZANDO EL FUTURO CON ACCIONES POSITIVAS PARA EL PLANETA',
        'hero.subtitle': 'La tecnología de Petgas transforma plásticos no reciclables en: Gasolina, Diesel, Parafina, Queroseno y Gas.',
        'hero.cta': 'CONOCE MÁS',
        'header.marquesina': 'BIENVENIDO A PETGAS MÉXICO\nTransformando residuos plásticos en energía sostenible',
        'header.marquesina2': 'Tecnología de punta en reciclaje de plásticos',
        
        // Sección de Plásticos
        'plastics.title': 'Plásticos que Procesamos',
        'plastics.subtitle': 'Transformamos diversos tipos de residuos plásticos en recursos valiosos',
        'plastics.pet': 'PET',
        'plastics.pet.desc': 'Tereftalato de Polietileno - Usado en botellas de agua y envases de alimentos',
        'plastics.pet.code': 'PET',
        'plastics.hdpe': 'HDPE',
        'plastics.hdpe.desc': 'Polietileno de Alta Densidad - Encontrado en envases de leche y botellas de detergente',
        'plastics.hdpe.code': 'HDPE',
        'plastics.ldpe': 'LDPE',
        'plastics.ldpe.desc': 'Polietileno de Baja Densidad - Usado en bolsas plásticas y empaques',
        'plastics.ldpe.code': 'LDPE',
        'plastics.pp': 'PP',
        'plastics.pp.desc': 'Polipropileno - Común en envases de alimentos y tapas de botellas',
        'plastics.pp.code': 'PP',
        'plastics.ps': 'PS',
        'plastics.ps.desc': 'Poliestireno - Usado en cubiertos desechables y empaques de espuma',
        'plastics.ps.code': 'PS',
        'plastics.other': 'Otros Plásticos',
        'plastics.other.desc': 'Varios otros tipos de plásticos que pueden ser procesados',
        'plastics.other.code': 'OTROS',
        'plastics.other.title': 'Otros Plásticos',
        'plastics.other.description': 'Podemos procesar varios otros tipos de plásticos no listados aquí',
        
        // Página de Equipo
        'team.page_title': 'Equipo - PETGAS',
        'team.meta_description': 'Conoce al equipo directivo de PETGAS, líderes en la transformación de residuos plásticos en energía limpia y sostenible.',
        'team.our_team': 'Nuestro Equipo',
        'team.management_team': 'Equipo Directivo',
        'team.research_team': 'Equipo de Investigación',
        'team.board_members': 'Consejo Directivo',
        'team.divisions': 'Divisiones',
        'team.leader': 'Líder',
        
        // Miembros del Equipo
        'team.directivos.daniel_rodriguez.name': 'Daniel Rodríguez Gutiérrez',
        'team.directivos.daniel_rodriguez.position': 'Director General',
        'team.directivos.daniel_rodriguez.division': 'Dirección General',
        
        'team.directivos.jose_escoto.name': 'José de Jesús Escoto Romero',
        'team.directivos.jose_escoto.position': 'Director Comercial',
        'team.directivos.jose_escoto.division': 'Área Comercial',
        
        'team.directivos.jesus_escoto.name': 'Jesús Manuel Escoto Faces',
        'team.directivos.jesus_escoto.position': 'Director de Mercadotecnia y Vinculación Global',
        'team.directivos.jesus_escoto.division': 'Vinculación Global',
        
        'team.directivos.andoni_alvarez.name': 'Andoni Álvarez Heiling',
        'team.directivos.andoni_alvarez.position': 'Director Jurídico',
        'team.directivos.andoni_alvarez.division': 'Área Legal',
        
        'team.directivos.diego_escoto.name': 'Diego Escoto Yunes',
        'team.directivos.diego_escoto.position': 'Director de Desarrollo Global',
        'team.directivos.diego_escoto.division': 'Vinculación Global',
        
        'team.directivos.fabio_baca.name': 'Fabio Baca Padilla',
        'team.directivos.fabio_baca.position': 'Director Desarrollo Tecnológico',
        'team.directivos.fabio_baca.division': 'Tecnología',
        
        'team.investigacion.kathia_liahut.name': 'Kathia Liahut Lopez',
        'team.investigacion.kathia_liahut.position': 'Responsable Área Química',
        'team.investigacion.kathia_liahut.division': 'Investigación',
        
        'team.consejo.christopher_trapp.name': 'Christopher Trapp',
        'team.consejo.christopher_trapp.position': 'Miembro del consejo',
        'team.consejo.christopher_trapp.division': 'Consejo Directivo',
        
        'team.divisiones.oceans.name': 'Petgas Oceans',
        'team.divisiones.oceans.position': 'División',
        'team.divisiones.oceans.leader': 'Roberto Cerda',
        'team.divisiones.oceans.leader_name': 'Roberto Cerda',
        
        // Sección de Energía
        'energy.title': 'Soluciones de Energía Limpia',
        'energy.pyrolysis.title': 'Proceso de Pirólisis',
        'energy.pyrolysis.description': 'Nuestra tecnología avanzada de pirólisis convierte residuos plásticos en combustibles limpios a través de la descomposición térmica en un ambiente libre de oxígeno.',
        'energy.no_burn.title': 'Sin Quema',
        'energy.no_burn.description': 'Nuestro proceso no involucra combustión, haciéndolo amigable con el medio ambiente y libre de emisiones.',
        'energy.process1': 'Conversión de Plástico a Combustible',
        'energy.goal': 'Nuestra Meta',
        'energy.mission': 'Nuestra Misión',
        
        // Estadísticas
        'stats.plastic_created': 'Plástico Creado',
        'stats.turns_into_microplastics': 'Se convierte en microplásticos',
        'stats.plastic_pieces': 'Piezas de Plástico',
        'stats.in_ocean_per_person': 'En el océano por persona',
        'stats.less_than_10': 'Menos del 10%',
        'stats.ever_recycled': 'Alguna vez reciclado',
        'stats.microplastics_smaller_than': 'Microplásticos más pequeños que',
        'stats.ingested_by_fish': 'Ingeridos por peces',

        // Sección de Plásticos - Información adicional
        'plastics.info1': 'Procesamos diversos tipos de plásticos para convertirlos en energía limpia',
        'plastics.info2': 'Nuestra tecnología permite reciclar plásticos que de otra manera terminarían en vertederos',
        'plastics.info3': 'Transformamos el problema de los residuos plásticos en una solución energética sostenible',
        'plastics.important': 'Importante',

        // Sección de Energía
        'energy.image_caption': 'Proceso de transformación de plástico a energía',

        // Sección CTA
        'cta.desc': 'Únete a nuestra misión de crear un futuro más limpio y sostenible para todos',

        // Sección de Beneficios
        'benefits.title': 'Beneficios de Nuestra Tecnología',
        'benefits.card1.title': 'Sostenibilidad',
        'benefits.card1.desc': 'Reducimos la huella de carbono y promovemos la economía circular',
        'benefits.card2.title': 'Eficiencia',
        'benefits.card2.desc': 'Tecnología de punta para máxima conversión de residuos a energía',
        'benefits.card3.title': 'Impacto Social',
        'benefits.card3.desc': 'Creamos empleos y mejoramos las comunidades donde operamos',

        // Sección de Valores
        'values.integrity.title': 'Integridad',
        'values.sustainability.title': 'Sostenibilidad',
        'values.sustainability.desc': 'Comprometidos con prácticas que protegen el medio ambiente y promueven la sostenibilidad',
        'values.innovation.title': 'Innovación',
        'values.cta': 'Conoce más',

        // Sección de Solución
        'solution.subtitle': 'Tecnología avanzada para un futuro más limpio',
        'solution.feature1.title': 'Tecnología Probada',
        'solution.feature1.desc': 'Sistemas de pirólisis de última generación con resultados comprobados',
        'solution.feature2.title': 'Calidad Garantizada',
        'solution.feature2.desc': 'Combustibles que cumplen con los estándares internacionales de calidad',
        'solution.feature3.title': 'Impacto Verificable',
        'solution.feature3.desc': 'Reducción mensurable de residuos plásticos y emisiones de CO₂',
        'solution.cta': 'Solicitar Cotización',
        'solution.image.title': 'Nuestro Proceso',
        'solution.image.desc': 'Tecnología de punta para la transformación de residuos en energía',

        // Sección de Proceso
        'process.step1.desc': 'Recolección selectiva de residuos plásticos de diferentes fuentes',
        'process.step2.desc': 'Clasificación y limpieza de materiales para garantizar la calidad del proceso',
        'process.step3.desc': 'Transformación de residuos en recursos valiosos a través de procesos térmicos',
        'process.step4.title': 'Refinación',
        'process.step4.desc': 'Proceso de purificación para obtener combustibles de la más alta calidad',
        'process.cta': 'Ver más detalles',

        // Sección de Máquinas
        'machines.cta': 'Solicitar información',

        // Página de Combustibles
        'page.combustibles.title': 'Combustibles Sostenibles',
        'page.combustibles.subtitle': 'Productos de alta calidad derivados del reciclaje de plásticos',
        'page.combustibles.video_fallback': 'Su navegador no soporta el elemento de video',

        // Página de Créditos
        'page.creditos.titulo': 'Créditos Plásticos',
        'page.creditos.subtitulo': 'Transformando residuos plásticos en oportunidades sostenibles',

        // Formulario de Contacto
        'contact.form.description': 'Complete el formulario y nos pondremos en contacto con usted a la brevedad',

        // Pie de página
        'footer.desc': 'Transformando residuos plásticos en energía limpia para un futuro sostenible',
        'footer.connect': 'Conéctate con nosotros',
        'footer.copyright': '© 2023 PETGAS México. Todos los derechos reservados.',
        'footer.contact': 'Contáctanos',
        'footer.privacy': 'Política de Privacidad',
        'footer.terms': 'Términos y Condiciones',

        // Sección de Impacto
        'impact.title': 'Impacto Ambiental',
        'impact.climate_crisis': 'Luchando Contra el Cambio Climático',
        'impact.climate_crisis.desc': 'Reduciendo la contaminación plástica y las emisiones de carbono a través de soluciones innovadoras de reciclaje.',
        'impact.marine_life': 'Protegiendo la Vida Marina',
        'impact.stats.title': 'Nuestro Impacto en Números',
        'impact.stats.subtitle': 'Haciendo una diferencia real en la lucha contra la contaminación plástica',
        'impact.stats.stat1': 'Toneladas de Plástico Procesadas',
        'impact.stats.stat1.desc': 'Reduciendo desechos en vertederos',
        'impact.stats.stat2': 'Litros de Combustible Producidos',
        'impact.stats.stat2.desc': 'A partir de residuos plásticos',
        'impact.stats.stat3': 'Emisiones de CO₂ Ahorradas',
        'impact.stats.stat3.desc': 'En comparación con métodos tradicionales',
        
        // Sección CTA
        'cta.title': '¿Listo para Hacer la Diferencia?',
        'cta.subtitle': 'Únete a nosotros en la creación de un futuro más limpio y sostenible',
        'cta.button': 'Comenzar',
        
        // Sección de Crisis
        'crisis.marine.title': 'Crisis de Contaminación Marina',
        'crisis.marine.desc': 'Millones de animales marinos mueren cada año debido a la contaminación plástica.',
        'crisis.islands.title': 'Islas de Plástico',
        'crisis.islands.desc': 'Enormes parches de basura flotante amenazan los ecosistemas marinos.',
        'crisis.reefs.title': 'Arrecifes en Peligro',
        'crisis.reefs.desc': 'Los desechos plásticos están destruyendo hábitats marinos vitales.',
        
        // Sección de Organización
        'org.title': 'Nuestra Organización',
        'org.subtitle': 'Comprometidos con soluciones sostenibles',
        'org.vision.title': 'Nuestra Visión',
        'org.vision.desc': 'Un mundo sin contaminación plástica donde los desechos se conviertan en un recurso valioso.',
        'org.mission.title': 'Nuestra Misión',
        'org.mission.desc': 'Proporcionar soluciones innovadoras de reciclaje que beneficien tanto al medio ambiente como a la economía.',
        'org.goals.title': 'Nuestros Objetivos',
        'org.goals.goal1': 'Reducir los desechos plásticos en vertederos y océanos',
        'org.goals.goal2': 'Crear soluciones energéticas sostenibles',
        'org.goals.goal3': 'Promover prácticas de economía circular',
        
        // Sección de Alianzas
        'alliances.title': 'Alianzas Estratégicas',
        'alliances.subtitle': 'Trabajando juntos por un futuro mejor',
        'sector1': 'Gobierno',
        'sector1.desc': 'Colaborando con agencias ambientales',
        'sector2': 'Sector Privado',
        'sector2.desc': 'Asociándonos con empresas ecológicas',
        'sector3': 'Comunidades',
        'sector3.desc': 'Involucrando a las comunidades locales en esfuerzos de reciclaje',
        
        // Sección de Compromisos
        'commitments.title': 'Nuestros Compromisos',
        'commitments.subtitle': 'Dedicados a la sostenibilidad y la innovación',
        'commitments.cta': 'Únete a Nuestra Misión',
        'commitments.circular_economy': 'Economía Circular',
        'commitments.circular_economy.desc': 'Promoviendo la reutilización y el reciclaje de materiales plásticos',
        'commitments.environment': 'Protección Ambiental',
        'commitments.environment.desc': 'Reduciendo la contaminación y preservando los recursos naturales',
        'commitments.innovation': 'Innovación Tecnológica',
        'commitments.innovation.desc': 'Desarrollando tecnologías avanzadas de reciclaje',
        'commitments.community': 'Compromiso Comunitario',
        'commitments.community.desc': 'Educando e involucrando a las comunidades en esfuerzos de sostenibilidad',
        
        // Sección de Valores
        'values.title': 'Nuestros Valores',
        'values.subtitle': 'Principios rectores que impulsan nuestra misión',
        'values.love_for_planet': 'Amor por el Planeta',
        'values.love_for_planet.desc': 'Estamos comprometidos a proteger y preservar nuestro medio ambiente para las generaciones futuras.',
        'values.integrity': 'Integridad',
        'values.integrity.desc': 'Conducimos nuestro negocio con honestidad, transparencia y prácticas éticas.',
        'values.innovation': 'Innovación',
        'values.innovation.desc': 'Buscamos continuamente nuevas y mejores formas de resolver los desafíos ambientales.',
        'values.cta_text': 'Únete a nosotros para marcar la diferencia',
        'values.cta_button': 'Contáctanos',
        
        // Sección de Solución
        'solution.tag': 'Nuestra Solución',
        'solution.title': 'Transformando Residuos en Recursos',
        'solution.description': 'Nuestra tecnología innovadora convierte los residuos plásticos en combustibles valiosos, creando una economía circular sostenible.',
        'solution.card1.title': 'Ecológico',
        'solution.card1.description': 'Reduciendo el impacto ambiental a través del reciclaje avanzado',
        'solution.card2.title': 'Eficiente',
        'solution.card2.description': 'Maximizando la recuperación de recursos a partir de residuos plásticos',
        'solution.card3.title': 'Sostenible',
        'solution.card3.description': 'Creando valor ambiental y económico a largo plazo',
        
        // Sección de Proceso
        'process.tag': 'Cómo Funciona',
        'process.title': 'Nuestro Proceso',
        'process.subtitle': 'De residuos plásticos a energía limpia en simples pasos',
        'process.step1.title': 'Recolección',
        'process.step1.description': 'Recolección de residuos plásticos de diversas fuentes',
        'process.step2.title': 'Clasificación',
        'process.step2.description': 'Separación de diferentes tipos de plásticos',
        'process.step3.title': 'Procesamiento',
        'process.step3.description': 'Transformación de residuos en recursos valiosos',
        
        // Sección de Máquinas
        'machines.title': 'NUESTROS EQUIPOS DE PIRÓLISIS',
        'machines.subtitle': 'Tecnología de punta para la transformación de residuos plásticos en combustibles limpios y sostenibles',
        'machines.equipment.p90': 'PETGAS P-90',
        'machines.equipment.p90.desc': 'Sistema de pirólisis compacto ideal para pequeñas empresas y proyectos piloto. Procesa 90 kg por ciclo con alta eficiencia energética.',
        'machines.equipment.4k1r': 'PETGAS 4K-1R',
        'machines.equipment.4k1r.desc': 'Sistema industrial con reactor simple para procesamiento continuo de residuos plásticos. Ideal para medianas empresas con alta producción de desechos.',
        'machines.equipment.4k2r': 'PETGAS 4K-2R',
        'machines.equipment.4k2r.desc': 'Sistema de doble reactor para máxima eficiencia y producción continua. Perfecto para grandes volúmenes de procesamiento de residuos plásticos.',
        
        // Especificaciones técnicas
        'machines.specs.capacity': 'Capacidad',
        'machines.specs.duration': 'Duración',
        'machines.specs.production': 'Producción',
        'machines.specs.power': 'Potencia',
        'machines.specs.operators': 'Operadores',
        'machines.specs.gas_consumption': 'Consumo Gas LP',
        'machines.specs.quick_start': 'Inicio Rápido',
        'machines.specs.cycle': 'ciclo',
        'machines.specs.startup_time': '1-2h/encendido',
        'machines.specs.capacity_value': '90 kg',
        'machines.specs.duration_value': '5-6 horas',
        'machines.specs.production_value': '45L Gasolina + 25L Diésel',
        'machines.specs.power_value': '5 kW',
        'machines.specs.operators_value': '3 personas',
        'machines.specs.gas_consumption_value': '15 L/h',
        
        // CTA
        'machines.cta.button': 'Solicitar cotización',
        'machines.cta.call': 'Llamar Ahora',
        'machines.cta.contact': 'Nuestro equipo está listo para asesorarte sin compromiso',
        'machines.cta.title': '¿Listo para transformar residuos en recursos valiosos?',
        'machines.cta.subtitle': 'Únete a la revolución de la economía circular y convierte tu problema de residuos plásticos en una oportunidad de negocio sostenible y rentable.',
        
        // Proceso
        'machines.process.title': 'Nuestro Proceso',
        'machines.process.subtitle': 'Conoce cómo transformamos los residuos plásticos en combustibles de alta calidad a través de nuestra tecnología de pirólisis no catalítica.',
        'machines.process.step1': 'Recolección',
        'machines.process.step1.desc': 'Recolección de residuos plásticos post-consumo de diferentes fuentes.',
        'machines.process.step2': 'Clasificación y Limpieza',
        'machines.process.step2.desc': 'Separación por tipo de plástico y eliminación de impurezas.',
        'machines.process.step3': 'Trituración',
        'machines.process.step3.desc': 'Reducción del tamaño de los residuos para facilitar su procesamiento.',
        'machines.process.step4': 'Pirólisis',
        'machines.process.step4.desc': 'Transformación térmica en ausencia de oxígeno para obtener combustibles.',
        'machines.process.step5': 'Refinación',
        'machines.process.step5.desc': 'Proceso de purificación para obtener combustibles de alta calidad.',
        
        // Página de Contacto
        'contact.hero.title': 'Contáctanos',
        'contact.hero.subtitle': 'Estamos aquí para responder tus preguntas y ayudarte con lo que necesites.',
        'contact.info.title': 'Información de Contacto',
        'contact.info.subtitle': 'Ponte en contacto con nosotros a través de cualquiera de estos medios',
        'contact.address': 'Ciudad de México, México',
        'contact.phone': 'Teléfono',
        'contact.email': 'Correo Electrónico',
        'contact.hours': 'Horario de Atención',
        'contact.hours.value': 'Lunes a Viernes: 9:00 AM - 6:00 PM\nSábados: 9:00 AM - 2:00 PM',
        'contact.social': 'Síguenos en Redes Sociales',
        'contact.form.title': 'Envíanos un Mensaje',
        'contact.form.subtitle': 'Completa el formulario y nos pondremos en contacto contigo a la brevedad.',
        'contact.form.name': 'Nombre Completo',
        'contact.form.email': 'Correo Electrónico',
        'contact.form.phone': 'Teléfono',
        'contact.form.subject': 'Asunto',
        'contact.form.select_subject': 'Selecciona un asunto',
        'contact.form.subject.quote': 'Solicitud de Cotización',
        'contact.form.subject.sales': 'Información de Ventas',
        'contact.form.subject.support': 'Soporte Técnico',
        'contact.form.subject.jobs': 'Bolsa de Trabajo',
        'contact.form.subject.press': 'Prensa y Medios',
        'contact.form.subject.other': 'Otro',
        'contact.form.message': 'Mensaje',
        'contact.form.privacy': 'Acepto la',
        'contact.form.privacy_link': 'Política de Privacidad',
        'contact.form.submit': 'Enviar Mensaje',
        'contact.form.required': '* Campos obligatorios',
        'contact.success.title': '¡Mensaje Enviado!',
        'contact.success.message': 'Gracias por contactarnos. Hemos recibido tu mensaje y nos pondremos en contacto contigo a la brevedad.',
        'contact.error.title': 'Error',
        'contact.error.message': 'Ocurrió un error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.',
        'machines.process.step6': 'Almacenamiento',
        'machines.process.step6.desc': 'Almacenamiento seguro de los combustibles obtenidos.',
        
        // Beneficios
        'machines.benefits.title': 'Beneficios Clave',
        'machines.benefits.subtitle': 'Nuestros equipos ofrecen ventajas significativas para tu negocio y el medio ambiente',
        'machines.benefits.waste': 'Reducción de Residuos',
        'machines.benefits.waste.desc': 'Eliminamos plásticos no reciclables que de otra manera terminarían en vertederos o en el océano, contribuyendo a un planeta más limpio.',
        'machines.benefits.energy': 'Energía Limpia',
        'machines.benefits.energy.desc': 'Producción de combustibles con hasta un 80% menos de emisiones de CO₂ en comparación con los combustibles fósiles tradicionales.',
        'machines.benefits.economic': 'Rentabilidad',
        'machines.benefits.economic.desc': 'Conversión de un problema de residuos en una fuente de ingresos sostenible.',
        'machines.benefits.versatility': 'Versatilidad',
        'machines.benefits.versatility.desc': 'Capacidad de procesar diferentes tipos de plásticos en un solo equipo.',
        'machines.benefits.safety': 'Seguridad',
        'machines.benefits.safety.desc': 'Sistemas avanzados de seguridad y control para operaciones libres de riesgos y respetuosas con el medio ambiente.',
        
        // Página de Créditos
        'page.creditos.hero.title': 'Créditos Plásticos',
        'page.creditos.hero.subtitle': 'Hemos construido una infraestructura de tecnología y personas para capturar los desechos plásticos.',
        'page.creditos.soluciones.title': 'Soluciones Impactantes',
        'page.creditos.soluciones.subtitle': 'Combinamos tecnología de vanguardia con impacto social para crear soluciones sostenibles',
        'marquee.welcome': 'Bienvenido a PETGAS',
        'marquee.tech': 'Tecnología de vanguardia en reciclaje de plásticos',
        'logo.alt': 'Logo de PETGAS',
        
        // Página de Combustibles
        'page.combustibles.hero.title': 'COMBUSTIBLES NO FÓSILES',
        'page.combustibles.hero.subtitle': 'Combustibles de alta calidad obtenidos a través de nuestro proceso de transformación de residuos plásticos.',
        'page.combustibles.conversion.title': 'CONVERSIÓN DE MATERIA EN ENERGÍA',
        'page.combustibles.conversion.subtitle': '1 KG de plástico =',
        'page.combustibles.types.title': 'TIPOS DE COMBUSTIBLES',
        'page.combustibles.types.subtitle': 'Productos de alta calidad derivados del proceso de pirólisis',
        'page.combustibles.process.title': 'NUESTRO PROCESO',
        'page.combustibles.process.subtitle': 'Transformación eficiente de residuos plásticos en energía limpia',
        'page.combustibles.benefits.title': 'BENEFICIOS',
        'page.combustibles.benefits.subtitle': 'Ventajas de nuestros combustibles sostenibles',
        
        // Mobile Menu
        'mobile.menu.open': 'Menú',
        'mobile.menu.close': 'Cerrar menú',
        'mobile.menu.home': 'Inicio',
        'mobile.menu.team': 'Equipo',
        'mobile.menu.machines': 'Máquinas',
        'mobile.menu.fuels': 'Combustibles',
        'mobile.menu.credits': 'Créditos Plásticos',
        'mobile.menu.contact': 'Contacto',
        'mobile.menu.language': 'Idioma',
        'mobile.menu.spanish': 'Español',
        'mobile.menu.english': 'Inglés',
        
        // Missing Combustibles Section
        'page.combustibles.process_description': 'A través de un proceso de Pirólisis No Catalítica o Ingeniería Inversa que se realiza en ausencia de oxígeno. No quemamos plástico. Realizamos un proceso de gasificación cerrada. No generamos ningún tipo de emisión al medio ambiente. Transformamos los residuos plásticos de su estado sólido original a un estado gaseoso, para luego condensar a través de un innovador proceso cuántico basado en la longitud de la cadena de carbono de cada combustible, obteniendo productos de mejor calidad que los combustibles fósiles utilizados actualmente.',
        'page.combustibles.products_title': 'Nuestros Productos',
        'page.combustibles.products_subtitle': 'Combustibles de alta calidad obtenidos a través de nuestro proceso de transformación de residuos plásticos.',
        'page.combustibles.petgas_ultra_title': 'PETGAS ULTRA',
        'page.combustibles.petgas_ultra_desc': 'Combustible premium de alto octanaje, representa el 48% del producto final.',
        'page.combustibles.petgas_ultra_prop1': '48% del rendimiento',
        'page.combustibles.petgas_ultra_prop2': 'Alto octanaje',
        'page.combustibles.petdiesel_title': 'PETDIESEL',
        'page.combustibles.petdiesel_desc': 'Combustible diésel de alto rendimiento, representa el 28% del producto final.',
        'page.combustibles.petdiesel_prop1': '28% del rendimiento',
        'page.combustibles.petdiesel_prop2': 'Alto poder calorífico',
        'page.combustibles.petdiesel_prop3': 'Bajo en azufre',
        'page.combustibles.heavy_petdiesel_title': 'PetDiesel Pesado',
        'page.combustibles.heavy_petdiesel_desc': 'Combustible para aviación, representa el 12% del producto final.',
        'page.combustibles.heavy_petdiesel_prop1': '12% del rendimiento',
        'page.combustibles.heavy_petdiesel_prop2': 'Alto rendimiento',
        'page.combustibles.heavy_petdiesel_prop3': 'Para uso aeronáutico',
        'page.combustibles.petfina_title': 'PETFINA',
        'page.combustibles.petfina_desc': 'Producto refinado, representa el 5% del producto final.',
        'page.combustibles.petfina_prop1': '5% del rendimiento',
        'page.combustibles.petfina_prop2': 'Alta pureza',
        'page.combustibles.petfina_prop3': 'Usos específicos',
        'page.combustibles.petsoleo_title': 'PETSOLEO',
        'page.combustibles.petsoleo_desc': 'Producto secundario, representa el 5% del producto final.',
        'page.combustibles.petsoleo_prop1': '5% del rendimiento',
        'page.combustibles.petsoleo_prop2': 'Versátil',
        'page.combustibles.petsoleo_prop3': 'Múltiples usos industriales',
        'page.combustibles.coque_title': 'COQUE',
        'page.combustibles.coque_desc': 'Material residual no convertido, solo el 2% del total procesado.',
        'page.combustibles.coque_prop1': '2% del total',
        'page.combustibles.coque_prop2': 'Minimizado',
        'page.combustibles.coque_prop3': 'Gestionado responsablemente',
        'page.combustibles.chart_desc': 'A través de un proceso de pirólisis no catalítica patentada, es posible transformar todo tipo de residuos plásticos mixtos en combustibles limpios listos para ser utilizados en cualquier motor.',
        'page.combustibles.chart_title': '1 KG DE PLÁSTICO =',
        'page.combustibles.chart_item1': 'PETGAS ULTRA (Gasolina):',
        'page.combustibles.chart_item2': 'PETDIESEL (Diésel UBA):',
        'page.combustibles.chart_item3': 'PETSENO (Queroseno):',
        'page.combustibles.chart_item4': 'PETFINA (Parafina):',
        'page.combustibles.chart_item5': 'PETSOLEO (Gas propano/butano):',
        'page.combustibles.chart.label6': 'RESIDUO (2%)',
        'page.combustibles.chart_footer': 'PPS = Porcentaje de Producción Simultánea',
        'page.combustibles.process_title': 'Nuestro Proceso de Conversión',
        'page.combustibles.process_subtitle': 'Tecnología patentada que transforma residuos plásticos en combustibles de alta calidad a través de un proceso sostenible y eficiente.',
        'page.combustibles.process_step1_title': 'Recolección de Residuos',
        'page.combustibles.process_step1_desc': 'Recolección de residuos plásticos post-consumo de diferentes fuentes.',
        'page.combustibles.process_step2_title': 'Clasificación y Limpieza',
        'page.combustibles.process_step2_desc': 'Separación por tipo de plástico y limpieza para eliminar impurezas.',
        'page.combustibles.process_step3_title': 'Proceso de Pirólisis No Catalítica',
        'page.combustibles.process_step3_desc': 'Transformación térmica de plásticos a 400-500°C en ausencia de oxígeno.',
        'page.combustibles.process_step4_title': 'Refinación',
        'page.combustibles.process_step4_desc': 'Purificación y separación de los diferentes hidrocarburos obtenidos.',
        'page.combustibles.process_step5_title': 'Control de Calidad',
        'page.combustibles.process_step5_desc': 'Análisis de laboratorio para garantizar los estándares de calidad requeridos.',
    },
    // English translations
    en: {
        // Meta tags
        'meta.title': 'PETGAS Mexico - Transforming Waste into Energy',
        'meta.description': 'We transform plastic waste into clean energy through innovative pyrolysis technologies. Sustainable solutions for a greener future.',
        
        // Navigation
        'nav.inicio': 'Home',
        'nav.equipo': 'Team',
        'nav.maquinas': 'Machines',
        
        // Team Page
        'team.page_title': 'Team - PETGAS',
        'team.meta_description': 'Meet the PETGAS management team, leaders in transforming plastic waste into clean and sustainable energy.',
        'team.our_team': 'Our Team',
        'team.management_team': 'Management Team',
        'team.research_team': 'Research Team',
        'team.board_members': 'Board Members',
        'team.divisions': 'Divisions',
        'team.leader': 'Leader',
        
        // Team Members
        'team.directivos.daniel_rodriguez.name': 'Daniel Rodríguez Gutiérrez',
        'team.directivos.daniel_rodriguez.position': 'General Director',
        'team.directivos.daniel_rodriguez.division': 'General Management',
        
        'team.directivos.jose_escoto.name': 'José de Jesús Escoto Romero',
        'team.directivos.jose_escoto.position': 'Commercial Director',
        'team.directivos.jose_escoto.division': 'Commercial Area',
        
        'team.directivos.jesus_escoto.name': 'Jesús Manuel Escoto Faces',
        'team.directivos.jesus_escoto.position': 'Marketing and Global Relations Director',
        'team.directivos.jesus_escoto.division': 'Global Relations',
        
        'team.directivos.andoni_alvarez.name': 'Andoni Álvarez Heiling',
        'team.directivos.andoni_alvarez.position': 'Legal Director',
        'team.directivos.andoni_alvarez.division': 'Legal Area',
        
        'team.directivos.diego_escoto.name': 'Diego Escoto Yunes',
        'team.directivos.diego_escoto.position': 'Global Development Director',
        'team.directivos.diego_escoto.division': 'Global Relations',
        
        'team.directivos.fabio_baca.name': 'Fabio Baca Padilla',
        'team.directivos.fabio_baca.position': 'Technology Development Director',
        'team.directivos.fabio_baca.division': 'Technology',
        
        'team.investigacion.kathia_liahut.name': 'Kathia Liahut Lopez',
        'team.investigacion.kathia_liahut.position': 'Head of Chemistry Department',
        'team.investigacion.kathia_liahut.division': 'Research',
        
        'team.consejo.christopher_trapp.name': 'Christopher Trapp',
        'team.consejo.christopher_trapp.position': 'Board Member',
        'team.consejo.christopher_trapp.division': 'Board of Directors',
        
        'team.divisiones.oceans.name': 'Petgas Oceans',
        'team.divisiones.oceans.position': 'Division',
        'team.divisiones.oceans.leader': 'Roberto Cerda',
        'team.divisiones.oceans.leader_name': 'Roberto Cerda',
        'nav.combustibles': 'Fuels',
        'nav.creditos': 'Plastic Credits',
        'nav.contacto': 'Contact',
        
        // Hero Section
        'hero.title': 'POWERING THE FUTURE WITH POSITIVE ACTIONS FOR THE PLANET',
        'hero.subtitle': 'Petgas technology transforms non-recyclable plastics into: Gasoline, Diesel, Paraffin, Kerosene, and Gas.',
        'hero.cta': 'LEARN MORE',
        'header.marquesina': 'WELCOME TO PETGAS MEXICO\nTransforming plastic waste into sustainable energy',
        
        // Plastics Section
        'plastics.title': 'Plastics We Process',
        'plastics.subtitle': 'We transform various types of plastic waste into valuable resources',
        'plastics.pet': 'PET',
        'plastics.pet.desc': 'Polyethylene Terephthalate - Used in water bottles and food containers',
        'plastics.pet.code': 'PET',
        'plastics.hdpe': 'HDPE',
        'plastics.hdpe.desc': 'High-Density Polyethylene - Found in milk jugs and detergent bottles',
        'plastics.hdpe.code': 'HDPE',
        'plastics.ldpe': 'LDPE',
        'plastics.ldpe.desc': 'Low-Density Polyethylene - Used in plastic bags and packaging',
        'plastics.ldpe.code': 'LDPE',
        'plastics.pp': 'PP',
        'plastics.pp.desc': 'Polypropylene - Common in food containers and bottle caps',
        'plastics.pp.code': 'PP',
        'plastics.ps': 'PS',
        'plastics.ps.desc': 'Polystyrene - Used in disposable cutlery and foam packaging',
        'plastics.ps.code': 'PS',
        'plastics.other': 'Other Plastics',
        'plastics.other.desc': 'Various other plastic types that can be processed',
        'plastics.other.code': 'OTHER',
        'plastics.other.title': 'Other Plastics',
        'plastics.other.description': 'We can process various other plastic types not listed here',
        
        // Energy Section
        'energy.title': 'Clean Energy Solutions',
        'energy.pyrolysis.title': 'Pyrolysis Process',
        'energy.pyrolysis.description': 'Our advanced pyrolysis technology converts plastic waste into clean fuels through thermal decomposition in an oxygen-free environment.',
        'energy.no_burn.title': 'No Burning',
        'energy.no_burn.description': 'Our process does not involve combustion, making it environmentally friendly and emission-free.',
        'energy.process1': 'Plastic to Fuel Conversion',
        'energy.goal': 'Our Goal',
        'energy.mission': 'Our Mission',
        
        // Impact Section
        'impact.title': 'Environmental Impact',
        'impact.climate_crisis': 'Fighting Climate Change',
        'impact.climate_crisis.desc': 'Reducing plastic pollution and carbon emissions through innovative recycling solutions.',
        'impact.marine_life': 'Protecting Marine Life',
        'impact.stats.title': 'Our Impact in Numbers',
        'impact.stats.subtitle': 'Making a real difference in the fight against plastic pollution',
        'impact.stats.stat1': 'Tons of Plastic Processed',
        'impact.stats.stat1.desc': 'Reducing landfill waste',
        'impact.stats.stat2': 'Liters of Fuel Produced',
        'impact.stats.stat2.desc': 'From plastic waste',
        'impact.stats.stat3': 'CO₂ Emissions Saved',
        'impact.stats.stat3.desc': 'Compared to traditional methods',
        
        // CTA Section
        'cta.title': 'Ready to Make a Difference?',
        'cta.subtitle': 'Join us in creating a cleaner, more sustainable future',
        'cta.button': 'Get Started',
        
        // Crisis Section
        'crisis.marine.title': 'Marine Pollution Crisis',
        'crisis.marine.desc': 'Millions of marine animals die each year due to plastic pollution.',
        'crisis.islands.title': 'Plastic Islands',
        'crisis.islands.desc': 'Massive floating garbage patches threaten marine ecosystems.',
        'crisis.reefs.title': 'Coral Reefs at Risk',
        'crisis.reefs.desc': 'Plastic waste is destroying vital marine habitats.',
        
        // Organization Section
        'org.title': 'Our Organization',
        'org.subtitle': 'Committed to sustainable solutions',
        'org.vision.title': 'Our Vision',
        'org.vision.desc': 'A world without plastic pollution where waste becomes a valuable resource.',
        'org.mission.title': 'Our Mission',
        'org.mission.desc': 'To provide innovative recycling solutions that benefit both the environment and the economy.',
        'org.goals.title': 'Our Goals',
        'org.goals.goal1': 'Reduce plastic waste in landfills and oceans',
        'org.goals.goal2': 'Create sustainable energy solutions',
        'org.goals.goal3': 'Promote circular economy practices',
        
        // Alliances Section
        'alliances.title': 'Strategic Alliances',
        'alliances.subtitle': 'Working together for a better future',
        'sector1': 'Government',
        'sector1.desc': 'Collaborating with environmental agencies',
        'sector2': 'Private Sector',
        'sector2.desc': 'Partnering with eco-conscious businesses',
        'sector3': 'Communities',
        'sector3.desc': 'Engaging local communities in recycling efforts',
        
        // Commitments Section
        'commitments.title': 'Our Commitments',
        'commitments.subtitle': 'Dedicated to sustainability and innovation',
        'commitments.cta': 'Join Our Mission',
        'commitments.circular_economy': 'Circular Economy',
        'commitments.circular_economy.desc': 'Promoting the reuse and recycling of plastic materials',
        'commitments.environment': 'Environmental Protection',
        'commitments.environment.desc': 'Reducing pollution and preserving natural resources',
        'commitments.innovation': 'Technological Innovation',
        'commitments.innovation.desc': 'Developing advanced recycling technologies',
        'commitments.community': 'Community Engagement',
        'commitments.community.desc': 'Educating and involving communities in sustainability efforts',
        
        // Values Section
        'values.title': 'Our Values',
        'values.subtitle': 'Guiding principles that drive our mission',
        'values.love_for_planet': 'Love for the Planet',
        'values.love_for_planet.desc': 'We are committed to protecting and preserving our environment for future generations.',
        'values.integrity': 'Integrity',
        'values.integrity.desc': 'We conduct our business with honesty, transparency, and ethical practices.',
        'values.innovation': 'Innovation',
        'values.innovation.desc': 'We continuously seek new and better ways to solve environmental challenges.',
        'values.cta_text': 'Join us in making a difference',
        'values.cta_button': 'Contact Us',
        
        // Solution Section
        'solution.tag': 'Our Solution',
        'solution.title': 'Transforming Waste into Resources',
        'solution.description': 'Our innovative technology converts plastic waste into valuable fuels, creating a sustainable circular economy.',
        'solution.card1.title': 'Eco-Friendly',
        'solution.card1.description': 'Reducing environmental impact through advanced recycling',
        'solution.card2.title': 'Efficient',
        'solution.card2.description': 'Maximizing resource recovery from plastic waste',
        'solution.card3.title': 'Sustainable',
        'solution.card3.description': 'Creating long-term environmental and economic value',
        
        // Process Section
        'process.tag': 'How It Works',
        'process.title': 'Our Process',
        'process.subtitle': 'From plastic waste to clean energy in simple steps',
        'process.step1.title': 'Collection',
        'process.step1.description': 'Gathering plastic waste from various sources',
        'process.step2.title': 'Sorting',
        'process.step2.description': 'Separating different types of plastics',
        'process.step3.title': 'Processing',
        'process.step3.description': 'Transforming waste into valuable resources',
        
        // Machines section (kept from previous implementation)
        'machines.title': 'OUR PYROLYSIS EQUIPMENT',
        'machines.subtitle': 'Cutting-edge technology for transforming plastic waste into clean and sustainable fuels',
        'machines.equipment.p90': 'PETGAS P-90',
        'machines.equipment.p90.desc': 'Compact pyrolysis system ideal for small businesses and pilot projects. Processes 90 kg per cycle with high energy efficiency.',
        'machines.equipment.4k1r': 'PETGAS 4K-1R',
        'machines.equipment.4k1r.desc': 'Industrial system with single reactor for continuous processing of plastic waste. Ideal for medium-sized businesses with high waste production.',
        'machines.equipment.4k2r': 'PETGAS 4K-2R',
        'machines.equipment.4k2r.desc': 'Dual reactor system for maximum efficiency and continuous production. Perfect for large-scale plastic waste processing.',
        'machines.specs.capacity': 'Capacity',
        'machines.specs.duration': 'Duration',
        'machines.specs.production': 'Production',
        'machines.specs.power': 'Power',
        'machines.specs.operators': 'Operators',
        'machines.specs.gas_consumption': 'LP Gas Consumption',
        'machines.specs.quick_start': 'Quick Start',
        'machines.specs.cycle': 'cycle',
        'machines.specs.startup_time': '1-2h/startup',
        'machines.specs.capacity_value': '90 kg',
        'machines.specs.duration_value': '5-6 hours',
        'machines.specs.production_value': '45L Gasoline + 25L Diesel',
        'machines.specs.power_value': '5 kW',
        'machines.specs.operators_value': '3 people',
        'machines.specs.gas_consumption_value': '15 L/h',
        'machines.cta.button': 'Request Quote',
        'machines.cta.call': 'Call Now',
        'machines.cta.contact': 'Our team is ready to advise you with no obligation',
        'machines.cta.title': 'Ready to transform waste into valuable resources?',
        'machines.cta.subtitle': 'Join the circular economy revolution and turn your plastic waste problem into a sustainable and profitable business opportunity.',
        'machines.process.title': 'Our Process',
        'machines.process.subtitle': 'Discover how we.transform plastic waste into high-quality fuels through our non-catalytic pyrolysis technology.',
        'machines.process.step1': 'Collection',
        'machines.process.step1.desc': 'Collection of post-consumer plastic waste from various sources.',
        'machines.process.step2': 'Sorting and Cleaning',
        'machines.process.step2.desc': 'Separation by plastic type and removal of impurities.',
        'machines.process.step3': 'Shredding',
        'machines.process.step3.desc': 'Size reduction of waste for easier processing.',
        'machines.process.step4': 'Pyrolysis',
        'machines.process.step4.desc': 'Thermal transformation in the absence of oxygen to obtain fuels.',
        'machines.process.step5': 'Refinement',
        'machines.process.step5.desc': 'Purification process to obtain high-quality fuels.',
        
        // Contact Page
        'contact.hero.title': 'Contact Us',
        'contact.hero.subtitle': 'We are here to answer your questions and help you with anything you need.',
        'contact.info.title': 'Contact Information',
        'contact.info.subtitle': 'Get in touch with us through any of these means',
        'contact.address': 'Mexico City, Mexico',
        'contact.phone': 'Phone',
        'contact.email': 'Email',
        'contact.hours': 'Business Hours',
        'contact.hours.value': 'Monday to Friday: 9:00 AM - 6:00 PM\nSaturdays: 9:00 AM - 2:00 PM',
        'contact.social': 'Follow Us on Social Media',
        'contact.form.title': 'Send Us a Message',
        'contact.form.subtitle': 'Fill out the form and we will get back to you as soon as possible.',
        'contact.form.name': 'Full Name',
        'contact.form.email': 'Email Address',
        'contact.form.phone': 'Phone Number',
        'contact.form.subject': 'Subject',
        'contact.form.select_subject': 'Select a subject',
        'contact.form.subject.quote': 'Quote Request',
        'contact.form.subject.sales': 'Sales Information',
        'contact.form.subject.support': 'Technical Support',
        'contact.form.subject.jobs': 'Job Opportunities',
        'contact.form.subject.press': 'Press & Media',
        'contact.form.subject.other': 'Other',
        'contact.form.message': 'Message',
        'contact.form.privacy': 'I accept the',
        'contact.form.privacy_link': 'Privacy Policy',
        'contact.form.submit': 'Send Message',
        'contact.form.required': '* Required fields',
        'contact.success.title': 'Message Sent!',
        'contact.success.message': 'Thank you for contacting us. We have received your message and will get back to you as soon as possible.',
        'contact.error.title': 'Error',
        'contact.error.message': 'An error occurred while sending the message. Please try again later.',
        'machines.process.step6': 'Storage',
        'machines.process.step6.desc': 'Safe storage of the obtained fuels.',
        'machines.benefits.title': 'Key Benefits',
        'machines.benefits.subtitle': 'Our equipment offers significant advantages for your business and the environment',
        'machines.benefits.waste': 'Waste Reduction',
        'machines.benefits.waste.desc': 'We eliminate non-recyclable plastics that would otherwise end up in landfills or the ocean, contributing to a cleaner planet.',
        'machines.benefits.energy': 'Clean Energy',
        'machines.benefits.energy.desc': 'Fuel production with up to 80% less CO₂ emissions compared to traditional fossil fuels.',
        'machines.benefits.economy': 'Profitability',
        'machines.benefits.economy.desc': 'Convert a waste problem into a sustainable source of income.',
        'machines.benefits.versatility': 'Versatility',
        'machines.benefits.versatility.desc': 'Ability to process different types of plastics in a single system.',
        'machines.benefits.compliance': 'Safety',
        'machines.benefits.safety.desc': 'Advanced safety and control systems for risk-free and environmentally friendly operations.',
        
        // Credits Page
        'page.creditos.hero.title': 'Plastic Credits',
        'page.creditos.hero.subtitle': 'We have built an infrastructure of technology and people to capture plastic waste.',
        'page.creditos.soluciones.title': 'Impactful Solutions',
        'page.creditos.soluciones.subtitle': 'We combine cutting-edge technology with social impact to create sustainable solutions',
        'marquee.welcome': 'Welcome to PETGAS',
        'marquee.tech': 'Cutting-edge plastic recycling technology',
        'logo.alt': 'PETGAS Logo',
        'nav.inicio': 'Home',
        'nav.equipo': 'Team',
        'nav.maquinas': 'Machines',
        'nav.combustibles': 'Fuels',
        'nav.creditos': 'Credits',
        'nav.contacto': 'Contact',
        
        // Fuels Page
        'page.combustibles.hero.title': 'NON-FOSSIL FUELS',
        'page.combustibles.hero.subtitle': 'High-quality fuels obtained through our plastic waste transformation process.',
        'page.combustibles.conversion.title': 'MATTER TO ENERGY CONVERSION',
        'page.combustibles.conversion.subtitle': '1 KG of plastic =',
        'page.combustibles.types.title': 'TYPES OF FUELS',
        'page.combustibles.types.subtitle': 'High-quality products derived from the pyrolysis process',
        'page.combustibles.process.title': 'OUR PROCESS',
        'page.combustibles.process.subtitle': 'Efficient transformation of plastic waste into clean energy',
        'page.combustibles.benefits.title': 'BENEFITS',
        'page.combustibles.benefits.subtitle': 'Advantages of our sustainable fuels',

        'page.combustibles.process_description': 'Through a process of Non-Catalytic Pyrolysis or Reverse Engineering which is carried out in the absence of oxygen. We do not burn plastic. We carry out a closed gasification process. We do not generate any kind of emission to the environment. We transform plastic waste from its original solid state to a gaseous state, to later condense through an innovative quantum process based on the length of the carbon chain of each fuel, obtaining better quality products than the fossil fuels currently used.',
        'page.combustibles.products_title': 'Our Products',
        'page.combustibles.products_subtitle': 'High-quality fuels obtained through our plastic waste transformation process.',
        'page.combustibles.petgas_ultra_title': 'PETGAS ULTRA',
        'page.combustibles.petgas_ultra_desc': 'Premium high-octane fuel, represents 48% of the final product.',
        'page.combustibles.petgas_ultra_prop1': '48% of the yield',
        'page.combustibles.petgas_ultra_prop2': 'High octane',
        'page.combustibles.petdiesel_title': 'PETDIESEL',
        'page.combustibles.petdiesel_desc': 'High-performance diesel fuel, represents 28% of the final product.',
        'page.combustibles.petdiesel_prop1': '28% of the yield',
        'page.combustibles.petdiesel_prop2': 'High calorific value',
        'page.combustibles.petdiesel_prop3': 'Low in sulfur',
        'page.combustibles.heavy_petdiesel_title': 'Heavy PetDiesel',
        'page.combustibles.heavy_petdiesel_desc': 'Aviation fuel, represents 12% of the final product.',
        'page.combustibles.heavy_petdiesel_prop1': '12% of the yield',
        'page.combustibles.heavy_petdiesel_prop2': 'High performance',
        'page.combustibles.heavy_petdiesel_prop3': 'For aeronautical use',
        'page.combustibles.petfina_title': 'PETFINA',
        'page.combustibles.petfina_desc': 'Refined product, represents 5% of the final product.',
        'page.combustibles.petfina_prop1': '5% of the yield',
        'page.combustibles.petfina_prop2': 'High purity',
        'page.combustibles.petfina_prop3': 'Specific uses',
        'page.combustibles.petsoleo_title': 'PETSOLEO',
        'page.combustibles.petsoleo_desc': 'Secondary product, represents 5% of the final product.',
        'page.combustibles.petsoleo_prop1': '5% of the yield',
        'page.combustibles.petsoleo_prop2': 'Versatile',
        'page.combustibles.petsoleo_prop3': 'Multiple industrial uses',
        'page.combustibles.coque_title': 'COKE',
        'page.combustibles.coque_desc': 'Unconverted residual material, only 2% of the total processed.',
        'page.combustibles.coque_prop1': '2% of the total',
        'page.combustibles.coque_prop2': 'Minimized',
        'page.combustibles.coque_prop3': 'Responsibly managed',
        'page.combustibles.chart_desc': 'Through a patented non-catalytic pyrolysis process, it is possible to transform all types of mixed plastic waste into clean fuels ready to be used in any engine.',
        'page.combustibles.chart_title': '1 KG OF PLASTIC =',
        'page.combustibles.chart_item1': 'PETGAS ULTRA (Gasoline):',
        'page.combustibles.chart_item2': 'PETDIESEL (UBA Diesel):',
        'page.combustibles.chart_item3': 'PETSENO (Kerosene):',
        'page.combustibles.chart_item4': 'PETFINA (Paraffin):',
        'page.combustibles.chart_item5': 'PETSOLEO (Propane/butane gas):',
        'page.combustibles.chart.label6': 'RESIDUE (2%)',
        'page.combustibles.meta.title': 'Fuels - PETGAS Mexico',
        'page.combustibles.petgas_ultra_alt': 'PETGAS ULTRA',
        'page.combustibles.heavy_petdiesel_alt': 'Heavy PetDiesel',
        'page.combustibles.petsoleo_alt': 'PETSOLEO',
        'page.combustibles.coque_alt': 'COKE',
        'page.combustibles.process_description': 'Through a process of Non-Catalytic Pyrolysis or Reverse Engineering which is carried out in the absence of oxygen. We do not burn plastic. We carry out a closed gasification process. We do not generate any kind of emission to the environment. We transform plastic waste from its original solid state to a gaseous state, to later condense through an innovative quantum process based on the length of the carbon chain of each fuel, obtaining better quality products than the fossil fuels currently used.',
        'page.combustibles.products_title': 'Our Products',
        'page.combustibles.products_subtitle': 'High-quality fuels obtained through our plastic waste transformation process.',
        'page.combustibles.chart_footer': 'PPS = Simultaneous Production Percentage',
        'page.combustibles.process_title': 'Our Conversion Process',
        'page.combustibles.process_subtitle': 'Patented technology that transforms plastic waste into high-quality fuels through a sustainable and efficient process.',
        'page.combustibles.process_step1_title': 'Waste Collection',
        'page.combustibles.process_step1_desc': 'Collection of post-consumer plastic waste from different sources.',
        'page.combustibles.process_step2_title': 'Classification and Cleaning',
        'page.combustibles.process_step2_desc': 'Separation by plastic type and cleaning to remove impurities.',
        'page.combustibles.process_step3_title': 'Non-Catalytic Pyrolysis Process',
        'page.combustibles.process_step3_desc': 'Thermal transformation of plastics at 400-500°C in the absence of oxygen.',
        'page.combustibles.process_step4_title': 'Refining',
        'page.combustibles.process_step4_desc': 'Purification and separation of the different hydrocarbons obtained.',
        'page.combustibles.process_step5_title': 'Quality Control',
        'page.combustibles.process_step5_desc': 'Laboratory analysis to ensure the required quality standards.'
    }
};

// Marcar como inicializado para evitar duplicados
window.translations._initialized = true;

// Asignar las traducciones al objeto global
Object.assign(window.translations, translations);

console.log('Translations loaded successfully', {
    availableLanguages: Object.keys(translations),
    totalTranslations: Object.values(translations).reduce((acc, lang) => acc + Object.keys(lang).length, 0)
});

// Función para obtener el idioma del navegador o del almacenamiento local
function getLanguage() {
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
        console.log(`Language found in localStorage: ${savedLang}`);
        return savedLang;
    }
    
    const browserLang = navigator.language.split('-')[0];
    console.log(`Browser language detected: ${browserLang}`);
    
    // Devolver 'en' si el idioma del navegador no es 'es'
    return browserLang === 'es' ? 'es' : 'en';
}

// Función para actualizar los textos de la página
function updateTexts(lang) {
    const language = lang || getLanguage();
    console.log(`Updating texts to: ${language}`);
    
    // Asegurarse de que las traducciones para el idioma seleccionado existen
    if (!window.translations || !window.translations[language]) {
        console.error(`Translations for language '${language}' not found.`);
        return;
    }
    
    const translationData = window.translations[language];
    
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translationData[key]) {
            // Si el elemento es un input o textarea, actualizar su valor o placeholder
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.placeholder) {
                    element.placeholder = translationData[key];
                } else {
                    element.value = translationData[key];
                }
            } else {
                element.innerHTML = translationData[key];
            }
        } else {
            console.warn(`Translation key not found: ${key} for language: ${language}`);
        }
    });
    
    // Actualizar el atributo lang de la etiqueta html
    document.documentElement.lang = language;
    console.log(`Page language attribute set to: ${language}`);
}

// Función para cambiar el idioma
function setLanguage(lang) {
    console.log(`Setting language to: ${lang}`);
    localStorage.setItem('language', lang);
    updateTexts(lang);
    
    // Actualizar el estado activo de los botones de idioma
    updateLanguageButtons(lang);
}

// Función para actualizar el estado de los botones de idioma
function updateLanguageButtons(currentLang) {
    document.querySelectorAll('.language-button').forEach(button => {
        if (button.getAttribute('data-lang') === currentLang) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

// Inicializar los botones de idioma
function initializeLanguageButtons() {
    console.log('Initializing language buttons...');
    document.querySelectorAll('.language-button').forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const lang = button.getAttribute('data-lang');
            console.log(`Language button clicked: ${lang}`);
            setLanguage(lang);
        });
    });
    
    // Establecer el estado activo inicial
    const currentLang = getLanguage();
    updateLanguageButtons(currentLang);
}

// Función de inicialización del sistema de traducción
let isTranslationSystemInitialized = false;
function initializeTranslationSystem() {
    if (isTranslationSystemInitialized) {
        console.log('Translation system already initialized.');
        return;
    }
    console.log('Initializing translation system...');
    
    updateTexts();
    initializeLanguageButtons();
    
    isTranslationSystemInitialized = true;
    console.log('Translation system initialized successfully.');
}
window.initializeTranslationSystem = initializeTranslationSystem;

// Inicializar el sistema cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM fully loaded, initializing translation system...');
        initializeTranslationSystem();
    });
} else {
    // DOM already loaded, initialize immediately
    console.log('DOM already loaded, initializing translation system...');
    initializeTranslationSystem();
}

console.log('translations.js script fully executed.');

// Export for module usage if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getLanguage,
        setLanguage,
        updateTexts,
        initializeTranslationSystem
    };
}}
