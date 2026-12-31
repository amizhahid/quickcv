import type { CVData } from "@/lib/cv";
import type { UiLang } from "@/lib/i18n";

type LocaleExample = {
  job: string; summary: string; skills: string[]; languages: string[];
  roles: string[]; education: string; degree: string; field: string;
  projects?: string[]; projectNames?: string[];
};

export const EXAMPLE_TRANSLATIONS: Record<Exclude<UiLang,"en">, Record<string,LocaleExample>> = {
pt:{
marketing:{job:"Especialista de Marketing",summary:"Especialista de marketing com mais de 4 anos a desenvolver marcas locais através das redes sociais, conteúdos e email. Transformo orçamentos reduzidos em envolvimento e vendas mensuráveis, com criatividade e dentro dos prazos.",skills:["Redes sociais","Marketing de conteúdo","SEO","Google Analytics","Canva","Redação publicitária","Anúncios Meta","Marketing por email"],languages:["Português (nativo)","Inglês (fluente)","Francês (básico)"],roles:["Aumentei o envolvimento no Instagram em 80% em 6 meses\nGeri campanhas pagas com ROAS médio de 3×\nConteúdo semanal no blogue aumentou o tráfego orgânico em 45%","Apoiei promoções sazonais e eventos na loja\nAumentei a lista de emails para mais de 2.000 subscritores"],degree:"Licenciatura",field:"Marketing e Comunicação",education:"Tese sobre marketing nas redes sociais para PME locais.",projectNames:["Bootcamp de Negócios Locais"],projects:["Formador voluntário que apoiou mais de 30 pequenas empresas com noções básicas de Instagram."]},
teacher:{job:"Professor",summary:"Professor do ensino básico com 6 anos de experiência a desenvolver competências de leitura, escrita e matemática. Reconhecido por aulas pacientes e estruturadas e por uma comunicação próxima com as famílias.",skills:["Planificação de aulas","Gestão de sala de aula","Literacia inicial","Avaliação","Comunicação com famílias","Educação inclusiva"],languages:["Português (nativo)","Crioulo cabo-verdiano (nativo)","Inglês (fluente)","Francês (básico)"],roles:["Aumentei a taxa de aprovação em leitura no 3.º ano de 62% para 81%\nCriei grupos diários de fonética; os alunos com mais dificuldades recuperaram num período\nEnviei atualizações semanais aos pais por caderno e reuniões","Apoiei aulas de turmas com 28 alunos\nConduzi atividades de recuperação de matemática em pequenos grupos"],degree:"Licenciatura",field:"Educação Básica",education:"Tese final: fluência de leitura inicial em salas de aula multilingues."},
developer:{job:"Programador Frontend",summary:"Programador frontend com mais de 3 anos a criar aplicações web rápidas e acessíveis com React e TypeScript. Foco no desempenho, em componentes limpos e em entregas semanais.",skills:["TypeScript","React","Next.js","Tailwind CSS","Node.js","APIs REST","Git","Testes","Acessibilidade"],languages:["Português (nativo)","Inglês (profissional)"],roles:["Reconstruí o checkout em Next.js: conversão +18% e LCP reduzido para 1,9 s\nCriei uma biblioteca de componentes partilhada por 4 programadores\nOrientei 2 programadores juniores em revisões de código","Entreguei 12 sites de clientes (comércio eletrónico, reservas e portefólios)\nPontuação média Lighthouse superior a 95 nos projetos"],degree:"Licenciatura",field:"Informática",education:"Especialização em tecnologias web.",projectNames:["QuickCV.cv","API Todo"],projects:["Criador de CV com pré-visualização em tempo real, PDFs e links partilháveis. Desenvolvido com Next.js e Supabase.","API REST com autenticação, limitação de pedidos e documentação OpenAPI."]},
administrator:{job:"Assistente Administrativo",summary:"Assistente administrativo com 5 anos a manter escritórios movimentados organizados — agendas, documentos, fornecedores e dados. Rigoroso, discreto e tranquilo sob pressão.",skills:["Microsoft Office","Google Workspace","Agendamento","Introdução de dados","Faturação","Gestão documental","Atendimento ao cliente"],languages:["Português (nativo)","Inglês (fluente)"],roles:["Geri agendas e logística de reuniões para uma equipa de 14 pessoas\nProcessei mais de 300 documentos por mês sem apontamentos de auditoria\nControlei faturas de fornecedores em folhas de cálculo","Atendi mais de 100 hóspedes por dia como primeiro contacto\nApoiei fechos de caixa e auditorias noturnas, sempre com saldo certo"],degree:"Ensino secundário",field:"Humanidades",education:"Formação em administração de escritório durante o último ano."},
designer:{job:"Designer Gráfico",summary:"Designer gráfico com 4 anos a criar identidades de marca, embalagens e conteúdos para redes sociais para clientes cabo-verdianos e europeus. Desenvolvo sistemas visuais consistentes, não peças isoladas.",skills:["Figma","Photoshop","Illustrator","Identidade de marca","Tipografia","Design para redes sociais","Design editorial"],languages:["Português (nativo)","Inglês (fluente)","Francês (conversacional)"],roles:["Criei sistemas de identidade para mais de 15 marcas, do logótipo à embalagem\nModelos para redes sociais duplicaram o envolvimento dos clientes\nDirigi sessões fotográficas de produtos para lançamentos de comércio eletrónico","Produzi conteúdos diários para redes sociais em 3 idiomas\nVerifiquei ficheiros antes da impressão de grandes formatos"],degree:"Certificado",field:"Design Gráfico",education:"Portefólio eleito o melhor da turma.",projectNames:["Rebranding do Café Maré"],projects:["Rebranding completo: identidade, copos, sinalética e design de menus."]},
sales:{job:"Representante Comercial",summary:"Representante comercial B2B com 5 anos a vender serviços a hotéis, lojas e escritórios em Santiago. Desempenho consistente acima das metas: média de 112% do objetivo durante 3 anos.",skills:["Vendas B2B","Negociação","CRM (HubSpot)","Gestão de contas","Propostas comerciais","Formação de produto"],languages:["Português (nativo)","Inglês (fluente)","Francês (básico)"],roles:["Atingi 112% da meta anual em 2023 e 2024\nConquistei mais de 40 novas contas de hotelaria e retalho\nReduzi o prazo de propostas de 48 horas para o próprio dia","Fui o melhor vendedor do departamento durante dois trimestres consecutivos\nAjudei a lançar um programa de fidelização com 2.000 membros em 6 meses"],degree:"Licenciatura",field:"Gestão",education:"Tese sobre técnicas de venda a retalho em mercados insulares."},
nurse:{job:"Enfermeiro Registado",summary:"Enfermeiro com 5 anos de experiência em cuidados médico-cirúrgicos e urgência. Calmo sob pressão, rigoroso na medicação e nos registos, e de confiança para doentes e famílias.",skills:["Cuidados ao doente","Administração de medicação","Terapia intravenosa","Triagem","Tratamento de feridas","Registos clínicos","Certificação BLS"],languages:["Português (nativo)","Crioulo cabo-verdiano (nativo)","Inglês (conversacional)"],roles:["Cuidei de 8–10 doentes por turno, incluindo vigilância pós-operatória\nZero erros de medicação em 3 anos, com auditorias de dupla verificação\nOrientei 4 enfermeiros recém-formados","Fiz triagem de mais de 30 doentes por dia nos períodos de maior afluência\nApoiei protocolos de trauma e emergências cardíacas"],degree:"Licenciatura",field:"Enfermagem",education:"Inscrito na Ordem dos Enfermeiros. Certificações BLS/ACLS."},
accountant:{job:"Contabilista",summary:"Contabilista com 6 anos em PME e apoio à auditoria — fechos mensais, IVA e processamento salarial para mais de 40 empresas. Rigoroso ao cêntimo e sereno perante prazos.",skills:["Relato financeiro","IVA e impostos","Processamento salarial","Reconciliações","Excel avançado","Primavera","Apoio à auditoria"],languages:["Português (nativo)","Inglês (profissional)"],roles:["Efetuei fechos mensais para mais de 40 clientes PME, sempre dentro do prazo\nReconciliei declarações de IVA sem penalizações em 2024\nReduzi o fecho de 12 para 7 dias com listas de verificação","Fiz fechos de caixa diários e reconciliações bancárias em 3 unidades\nTratei de mais de 200 faturas de fornecedores por mês"],degree:"Licenciatura",field:"Contabilidade e Finanças",education:"Formação para integração nas normas nacionais de contabilidade (SNCR)."},
engineer:{job:"Engenheiro Civil",summary:"Engenheiro civil com 7 anos a executar estradas, redes de água e edifícios em Santiago e Sal. Gerencio obras, orçamentos e empreiteiros com segurança e dentro dos prazos.",skills:["Gestão de projetos","AutoCAD","Fiscalização de obras","Orçamentação","Redes de água","Saúde e segurança","Concursos"],languages:["Português (nativo)","Inglês (fluente)","Francês (básico)"],roles:["Concluí a reabilitação rodoviária de 2,4 M€, 6 semanas antes do prazo\nCoordenei uma equipa de obra de 45 pessoas, sem acidentes com baixa\nReduzi o desperdício de materiais em 12% com novos planos de encomenda","Projetei drenagem para 3 zonas municipais, numa rede de 8 km\nPreparei desenhos técnicos AutoCAD para mais de 20 estruturas"],degree:"Mestrado",field:"Engenharia Civil",education:"Especialização em hidráulica. Membro da Ordem dos Engenheiros."},
"customer-service":{job:"Assistente de Apoio ao Cliente",summary:"Assistente de apoio ao cliente com 4 anos em viagens e telecomunicações. 96% de satisfação, serenidade em chamadas difíceis e fluência em PT/EN/FR — os clientes pedem para falar comigo.",skills:["Apoio ao cliente","Gestão de reclamações","Chat em direto","Sistemas CRM","Escuta ativa","Resolução de conflitos"],languages:["Português (nativo)","Inglês (fluente)","Francês (fluente)","Alemão (básico)"],roles:["Obtive 96% de satisfação em mais de 3.000 contactos por telefone, chat e email\nResolvi 88% dos casos no primeiro contacto\nFormei 6 novos agentes em técnicas de desescalada","Tratei mais de 60 questões de faturação por dia, com menos de 2% de escalamentos\nPassei do atendimento em loja para suporte telefónico em 8 meses"],degree:"Ensino secundário",field:"Humanidades",education:"Prémio de excelência no atendimento ao cliente no último ano."},
student:{job:"Estudante / Primeiro Emprego",summary:"Estudante de Gestão (3.º ano) à procura do primeiro estágio. Organizado, rápido a trabalhar com Excel e redes sociais, com experiência em voluntariado e projetos de grupo.",skills:["Microsoft Excel","Redes sociais","Pesquisa","Trabalho em equipa","Canva","Apoio a eventos","Introdução de dados"],languages:["Português (nativo)","Inglês (fluente)"],roles:["Ajudei a organizar 5 eventos comunitários com mais de 200 participantes\nGeri a receção e listas de participantes em Excel","Liderei uma equipa de 5 pessoas; entregámos um plano de campanha avaliado em 18/20\nDividi as tarefas de pesquisa, orçamento e apresentação"],degree:"Licenciatura (a decorrer)",field:"Administração de Empresas",education:"Média de 15/20. Foco em marketing e empreendedorismo.",projectNames:["Dia de Mercado Estudantil"],projects:["Organizei um mercado estudantil e recrutei 12 vendedores."]},
receptionist:{job:"Rececionista",summary:"Rececionista com 3 anos em hotéis e clínicas — a primeira voz tranquila da organização. Check-ins rápidos, reservas rigorosas e hóspedes que se lembram do meu nome.",skills:["Receção","Sistemas PMS e reservas","Central telefónica","Check-in e check-out","Gestão de caixa","Relação com hóspedes"],languages:["Português (nativo)","Inglês (fluente)","Francês (conversacional)","Alemão (básico)"],roles:["Fui o primeiro contacto de mais de 80 hóspedes por dia em PT/EN/FR\nMantive os erros de check-in abaixo de 1%, segundo auditorias\nApoiei auditorias noturnas e reconciliação de caixa","Agendei mais de 40 consultas por dia; chamadas de lembrete reduziram faltas em 30%"],degree:"Curso profissional",field:"Turismo e Hotelaria",education:"Especialização em operações de receção."},
manager:{job:"Gestor de Operações",summary:"Gestor de operações com 8 anos a liderar equipas de logística e serviços (até 35 pessoas e orçamentos de 1,2 M€). Identifico estrangulamentos, melhoro processos e apresento resultados.",skills:["Liderança de equipas","Gestão orçamental","Melhoria de processos","Relatórios de KPI","Fornecedores e compras","Gestão da mudança"],languages:["Português (nativo)","Inglês (profissional)"],roles:["Geri 32 colaboradores e um orçamento operacional anual de 1,2 M€\nReduzi custos de entrega em 14% ao renegociar contratos de transporte\nImplementei um painel semanal de KPI para a direção","Supervisionei uma equipa de preparação e embalagem de 12 pessoas\nReduzi o absentismo para metade com escalas mais equilibradas"],degree:"Mestrado",field:"Administração de Empresas (MBA)",education:"Unidades curriculares de operações e cadeia de abastecimento concluídas com distinção."},
driver:{job:"Motorista Profissional",summary:"Motorista profissional com 9 anos de experiência em carrinhas, miniautocarros e camiões ligeiros em Santiago e nas ligações inter-ilhas. Registo limpo, cuidadoso com a carga e disponível por turnos.",skills:["Condução defensiva","Planeamento de rotas","Inspeção de veículos","Manuseamento de carga","Navegação GPS","Mecânica básica"],languages:["Português (nativo)","Crioulo cabo-verdiano (nativo)"],roles:["Efetuei mais de 120 entregas diárias no corredor Praia–Assomada\nZero acidentes ou reclamações de carga em 4 anos\nFiz inspeções diárias a pneus, fluidos e luzes","Conduzi rotas regulares com mais de 40 passageiros por dia\nReconciliei tarifas e geri pagamentos em numerário"],degree:"Carta B + C",field:"Condução Profissional",education:"Carta sem pontos nem infrações até à data."},
chef:{job:"Chefe de Cozinha",summary:"Chefe de partida com 6 anos em cozinhas de resorts — serviços para 200 pessoas, peixe fresco e clássicos cabo-verdianos, além de menus internacionais. Certificado HACCP e calmo nos picos de serviço.",skills:["Cozinha cabo-verdiana","Marisco e peixe","Grelhados e à la carte","HACCP e segurança alimentar","Controlo de stock","Custeio de menus","Formação de equipas"],languages:["Português (nativo)","Inglês (fluente)","Francês (básico)"],roles:["Liderei a secção de grelhados em jantares diários para 200 pessoas\nReduzi o desperdício alimentar em 18% com pratos do dia e excedentes\nFormei 3 ajudantes até trabalharem autonomamente na secção","Preparei e cozinhei à la minute almoços para 120 pessoas\nGeri registos HACCP e entregas de fornecedores"],degree:"Curso profissional",field:"Artes Culinárias",education:"Certificação HACCP; melhor nota prática da turma."},
electrician:{job:"Eletricista",summary:"Eletricista certificado com 7 anos em instalações domésticas, comerciais e hoteleiras até 400 V. Histórico de segurança sem incidentes, diagnóstico rápido de avarias e documentação organizada.",skills:["Instalações residenciais","Instalações comerciais","Diagnóstico de avarias","Quadros elétricos","Noções de energia solar","Normas de segurança","Leitura de esquemas"],languages:["Português (nativo)","Crioulo cabo-verdiano (nativo)"],roles:["Executei instalações em mais de 60 habitações e 8 espaços comerciais por ano\nTempo médio de resposta a avarias inferior a 4 horas\nZero incidentes de segurança em 4 anos","Realizei instalações elétricas iniciais e finais num projeto de 120 habitações\nInstalei cabos e sistemas de contenção em alas de hotel"],degree:"Certificado profissional",field:"Instalação Elétrica",education:"Instalador certificado; qualificação em baixa tensão."},
cashier:{job:"Operador de Caixa",summary:"Operador de caixa com 3 anos em supermercados e postos de combustível movimentados. Fecho de caixa rigoroso, filas rápidas e deteção de fraude em reembolsos.",skills:["Sistemas POS","Gestão de numerário","Pagamentos com cartão","Reconciliação","Prevenção de perdas","Atendimento ao cliente"],languages:["Português (nativo)","Inglês (conversacional)"],roles:["Processei mais de 1.000 transações por semana, com diferenças inferiores a 0,1%\nFormei 5 novos operadores em POS e fecho de caixa\nPromovido a operador principal nos turnos de fim de semana","Apoiei a caixa nos períodos de maior movimento, reposição e organização de prateleiras"],degree:"Ensino secundário",field:"Humanidades",education:"Distinção em Matemática e formação em manuseamento de numerário."},
"security-guard":{job:"Segurança",summary:"Profissional de segurança com 5 anos em hotéis, eventos e instalações industriais, de dia e de noite. Licenciado, sereno perante incidentes e rigoroso nos registos.",skills:["Controlo de acessos","Rondas e CCTV","Registo de incidentes","Segurança de multidões","Noções de primeiros socorros","Resolução de conflitos"],languages:["Português (nativo)","Crioulo cabo-verdiano (nativo)","Inglês (básico)"],roles:["Assegurei o turno noturno num centro logístico com 40 movimentos de veículos por noite\nRegistei todos os incidentes e entreguei relatórios escritos\nZero perdas atribuídas ao posto em 3 anos","Controlei multidões em eventos até 3.000 pessoas\nFiz revistas de bagagem e organizei corredores de entrada nos picos"],degree:"Certificado profissional",field:"Segurança Privada",education:"Vigilante licenciado; certificado de primeiros socorros."},
hairdresser:{job:"Cabeleireiro / Barbeiro",summary:"Cabeleireiro com 5 anos em salões movimentados de Mindelo — cortes, coloração, tranças e barbearia. Taxa de remarcação de 70%, com clientes a reservar com um mês de antecedência.",skills:["Cortes femininos e masculinos","Coloração e balayage","Tranças","Barbearia","Consulta ao cliente","Vendas a retalho"],languages:["Português (nativo)","Crioulo cabo-verdiano (nativo)","Inglês (básico)"],roles:["Atendi 14–18 clientes por dia; 70% marcaram nova visita antes de sair\nEspecialista em balayage, tratamentos e extensões\nAumentei as vendas de produtos em 25% após formação","Apoiei cabeleireiros séniores em champô, brushing e tratamentos\nAssumi sábados sem marcação, criando lista de espera"],degree:"Certificado profissional",field:"Cabeleireiro",education:"Melhores notas práticas; distinção em teoria da cor."},
"project-manager":{job:"Gestor de Projetos",summary:"Gestor de projetos com 8 anos a entregar projetos de TI e operações entre 200 mil e 1,5 M€. Cumpri 90% dos prazos em mais de 25 lançamentos e domino tanto a gestão executiva como a execução diária.",skills:["Agile / Scrum","Orçamentos e previsões","Gestão de partes interessadas","Gestão de riscos","Jira / MS Project","Seleção de fornecedores"],languages:["Português (nativo)","Inglês (profissional)","Francês (básico)"],roles:["Concluí uma migração de faturação de 900 mil €, 2 semanas antes do prazo\nLiderei uma equipa multifuncional de 18 pessoas em 3 fornecedores\nApresentei relatórios mensais ao comité de direção","Coordenei mais de 30 lançamentos de clientes (web, aplicações e campanhas)\nReduzi atrasos nos pedidos de alteração com planeamento semanal"],degree:"Mestrado",field:"Gestão de Projetos",education:"Programa alinhado com PMP; projeto final avaliado em 19/20.",projectNames:["Programa de Implementação nas Ilhas"],projects:["Coordenei a implementação em 5 ilhas e formei mais de 200 utilizadores locais."]}
},
es:{
marketing:{job:"Especialista en Marketing",summary:"Especialista en marketing con más de 4 años impulsando marcas locales mediante redes sociales, contenidos y correo electrónico. Convierto presupuestos reducidos en interacción y ventas medibles, con creatividad y puntualidad.",skills:["Redes sociales","Marketing de contenidos","SEO","Google Analytics","Canva","Redacción publicitaria","Anuncios Meta","Email marketing"],languages:["Portugués (nativo)","Inglés (fluido)","Francés (básico)"],roles:["Aumenté la interacción en Instagram un 80% en 6 meses\nGestioné campañas de pago con un ROAS medio de 3×\nEl contenido semanal del blog elevó el tráfico orgánico un 45%","Apoyé promociones de temporada y eventos en tienda\nAmplié la lista de correo hasta más de 2.000 suscriptores"],degree:"Grado",field:"Marketing y Comunicación",education:"Tesis sobre marketing en redes sociales para pymes locales.",projectNames:["Bootcamp de Negocios Locales"],projects:["Formador voluntario que ayudó a más de 30 pequeñas empresas con los fundamentos de Instagram."]},
teacher:{job:"Docente",summary:"Docente de primaria con 6 años de experiencia ayudando a niños a dominar la lectura, la escritura y las matemáticas. Reconocido por clases pacientes y estructuradas y una comunicación cercana con las familias.",skills:["Planificación didáctica","Gestión del aula","Alfabetización inicial","Evaluación","Comunicación con familias","Educación inclusiva"],languages:["Portugués (nativo)","Criollo caboverdiano (nativo)","Inglés (fluido)","Francés (básico)"],roles:["Elevé la tasa de aprobados en lectura de 3.º del 62% al 81%\nIntroduje grupos diarios de fonética; el alumnado con más dificultades se puso al día en un trimestre\nInformes semanales a las familias mediante cuaderno y reuniones","Apoyé clases de 28 alumnos\nDirigí refuerzo de matemáticas en grupos reducidos"],degree:"Grado",field:"Educación Básica",education:"Trabajo final: fluidez lectora inicial en aulas multilingües."},
developer:{job:"Desarrollador Frontend",summary:"Desarrollador frontend con más de 3 años creando aplicaciones web rápidas y accesibles con React y TypeScript. Me centro en el rendimiento, los componentes limpios y las entregas semanales.",skills:["TypeScript","React","Next.js","Tailwind CSS","Node.js","API REST","Git","Pruebas","Accesibilidad"],languages:["Portugués (nativo)","Inglés (profesional)"],roles:["Reconstruí el proceso de pago en Next.js: conversión +18% y LCP reducido a 1,9 s\nIntroduje una biblioteca de componentes compartida por 4 desarrolladores\nMentoricé a 2 desarrolladores junior mediante revisiones de código","Entregué 12 webs de clientes (comercio electrónico, reservas y portafolios)\nPuntuación Lighthouse media superior a 95 en los proyectos"],degree:"Grado",field:"Informática",education:"Especialización en tecnologías web.",projectNames:["QuickCV.cv","API de tareas"],projects:["Creador de CV con vista previa en directo, PDF generados y enlaces compartibles. Desarrollado con Next.js y Supabase.","API REST con autenticación, limitación de solicitudes y documentación OpenAPI."]},
administrator:{job:"Asistente Administrativo",summary:"Asistente administrativo con 5 años manteniendo oficinas con gran actividad en orden: agendas, documentos, proveedores y datos. Preciso, discreto y sereno bajo presión.",skills:["Microsoft Office","Google Workspace","Programación de citas","Introducción de datos","Facturación","Gestión documental","Atención al cliente"],languages:["Portugués (nativo)","Inglés (fluido)"],roles:["Gestioné agendas y reuniones para un equipo de 14 personas\nTramité más de 300 documentos al mes sin incidencias de auditoría\nControlé facturas de proveedores en hojas de cálculo","Atendí a más de 100 huéspedes al día como primer contacto\nApoyé cierres de caja y auditorías nocturnas, siempre cuadradas"],degree:"Secundaria",field:"Humanidades",education:"Formación en administración de oficina durante el último curso."},
designer:{job:"Diseñador Gráfico",summary:"Diseñador gráfico con 4 años creando identidades de marca, envases y contenido social para clientes caboverdianos y europeos. Diseño sistemas visuales, no piezas aisladas.",skills:["Figma","Photoshop","Illustrator","Identidad de marca","Tipografía","Diseño para redes sociales","Diseño editorial"],languages:["Portugués (nativo)","Inglés (fluido)","Francés (conversacional)"],roles:["Diseñé sistemas de identidad para más de 15 marcas, del logotipo al envase\nLas plantillas sociales duplicaron la interacción de clientes\nDirigí sesiones de producto para lanzamientos de comercio electrónico","Creé contenido diario para redes sociales en 3 idiomas\nRevisé archivos antes de imprimir en gran formato"],degree:"Certificado",field:"Diseño Gráfico",education:"Portafolio elegido como el mejor de la promoción.",projectNames:["Rebranding de Café Maré"],projects:["Rebranding integral: identidad, vasos, señalética y diseño de menús."]},
sales:{job:"Representante de Ventas",summary:"Representante comercial B2B con 5 años vendiendo servicios a hoteles, comercios y oficinas de Santiago. Rendimiento constante por encima del objetivo: media del 112% durante 3 años.",skills:["Ventas B2B","Negociación","CRM (HubSpot)","Gestión de cuentas","Presupuestos comerciales","Formación de producto"],languages:["Portugués (nativo)","Inglés (fluido)","Francés (básico)"],roles:["Alcancé el 112% del objetivo anual en 2023 y 2024\nAbrí más de 40 nuevas cuentas de hoteles y comercios\nReduje el plazo de presupuestos de 48 horas al mismo día","Fui el mejor vendedor del departamento durante dos trimestres seguidos\nAyudé a lanzar un programa de fidelización con 2.000 miembros en 6 meses"],degree:"Grado",field:"Dirección de Empresas",education:"Tesis sobre técnicas de venta minorista en mercados insulares."},
nurse:{job:"Enfermero/a",summary:"Enfermero/a con 5 años en atención médico-quirúrgica y urgencias. Sereno bajo presión, meticuloso con la medicación y los registros, y de confianza para pacientes y familias.",skills:["Atención al paciente","Administración de medicación","Terapia intravenosa","Triaje","Cuidado de heridas","Historias clínicas","Certificación BLS"],languages:["Portugués (nativo)","Criollo caboverdiano (nativo)","Inglés (conversacional)"],roles:["Atendí a 8–10 pacientes por turno, incluido el seguimiento posoperatorio\nCero errores de medicación en 3 años mediante auditorías de doble comprobación\nFormé a 4 enfermeros recién titulados","Realicé triaje de más de 30 pacientes al día en horas punta\nApoyé protocolos de trauma y urgencias cardíacas"],degree:"Grado",field:"Enfermería",education:"Inscrito en la Ordem dos Enfermeiros. Certificaciones BLS/ACLS."},
accountant:{job:"Contable",summary:"Contable con 6 años en pymes y apoyo a auditorías: cierres mensuales, IVA y nóminas para más de 40 empresas. Precisión al céntimo y calma ante los plazos.",skills:["Informes financieros","IVA e impuestos","Nóminas","Conciliaciones","Excel avanzado","Primavera","Apoyo a auditorías"],languages:["Portugués (nativo)","Inglés (profesional)"],roles:["Realicé cierres mensuales para más de 40 pymes, siempre dentro del plazo\nConcilié declaraciones de IVA sin sanciones en 2024\nReduje el cierre de 12 a 7 días mediante listas de control","Realicé cierres de caja y conciliaciones bancarias diarias en 3 establecimientos\nGestioné más de 200 facturas de proveedores al mes"],degree:"Grado",field:"Contabilidad y Finanzas",education:"Formación para la incorporación a los principios contables nacionales (SNCR)."},
engineer:{job:"Ingeniero Civil",summary:"Ingeniero civil con 7 años ejecutando carreteras, redes de agua y edificios en Santiago y Sal. Gestiono obras, presupuestos y contratistas con seguridad y puntualidad.",skills:["Gestión de proyectos","AutoCAD","Supervisión de obras","Presupuestos","Redes de agua","Salud y seguridad","Licitaciones"],languages:["Portugués (nativo)","Inglés (fluido)","Francés (básico)"],roles:["Entregué una rehabilitación viaria de 2,4 M€, 6 semanas antes del plazo\nCoordiné un equipo de obra de 45 personas, sin accidentes con baja\nReduje el desperdicio de materiales un 12% con nuevos pedidos","Diseñé drenaje para 3 zonas municipales, una red de 8 km\nPreparé planos de taller en AutoCAD para más de 20 estructuras"],degree:"Máster",field:"Ingeniería Civil",education:"Especialización en hidráulica. Miembro de la Ordem dos Engenheiros."},
"customer-service":{job:"Representante de Atención al Cliente",summary:"Representante de atención al cliente con 4 años en viajes y telecomunicaciones. 96% de satisfacción, calma en llamadas difíciles y fluidez en PT/EN/FR; los clientes piden hablar conmigo.",skills:["Atención al cliente","Gestión de reclamaciones","Chat en directo","Sistemas CRM","Escucha activa","Desescalada"],languages:["Portugués (nativo)","Inglés (fluido)","Francés (fluido)","Alemán (básico)"],roles:["Logré un 96% de satisfacción en más de 3.000 contactos por teléfono, chat y email\nResolví el 88% de los casos en el primer contacto\nFormé a 6 agentes nuevos en técnicas de desescalada","Atendí más de 60 consultas de facturación al día, con menos del 2% de escalados\nPasé de tienda a soporte telefónico en 8 meses"],degree:"Secundaria",field:"Humanidades",education:"Premio a la excelencia en atención al cliente en el último curso."},
student:{job:"Estudiante / Primer Empleo",summary:"Estudiante de Empresa (3.º curso) que busca sus primeras prácticas. Organizado, rápido con Excel y redes sociales, y con experiencia en voluntariado y proyectos en equipo.",skills:["Microsoft Excel","Redes sociales","Investigación","Trabajo en equipo","Canva","Apoyo a eventos","Introducción de datos"],languages:["Portugués (nativo)","Inglés (fluido)"],roles:["Ayudé a organizar 5 eventos comunitarios con más de 200 asistentes\nGestioné la mesa de registro y listas de participantes en Excel","Lideré un equipo de 5 personas; entregamos un plan de campaña calificado con 18/20\nRepartí las tareas de investigación, presupuesto y presentación"],degree:"Grado (en curso)",field:"Administración de Empresas",education:"Nota media 15/20. Enfoque en marketing y emprendimiento.",projectNames:["Mercado Estudiantil"],projects:["Organicé un mercado estudiantil y recluté a 12 vendedores."]},
receptionist:{job:"Recepcionista",summary:"Recepcionista con 3 años en hoteles y clínicas: la primera voz serena del negocio. Registros rápidos, reservas precisas y huéspedes que recuerdan mi nombre.",skills:["Recepción","Sistemas PMS y reservas","Centralita","Entrada y salida","Gestión de caja","Relación con huéspedes"],languages:["Portugués (nativo)","Inglés (fluido)","Francés (conversacional)","Alemán (básico)"],roles:["Atendí a más de 80 huéspedes al día en PT/EN/FR\nMantuve los errores de registro por debajo del 1%, según auditorías\nApoyé auditorías nocturnas y cuadre de caja","Programé más de 40 citas al día; los recordatorios redujeron las ausencias un 30%"],degree:"Curso profesional",field:"Turismo y Hostelería",education:"Especialización en operaciones de recepción."},
manager:{job:"Gerente de Operaciones",summary:"Gerente de operaciones con 8 años dirigiendo equipos de logística y servicios (hasta 35 personas y presupuestos de 1,2 M€). Detecto cuellos de botella, mejoro procesos y aporto resultados.",skills:["Liderazgo de equipos","Gestión presupuestaria","Mejora de procesos","Informes KPI","Proveedores y compras","Gestión del cambio"],languages:["Portugués (nativo)","Inglés (profesional)"],roles:["Gestioné a 32 empleados y un presupuesto operativo anual de 1,2 M€\nReduje costes de entrega un 14% al renegociar contratos de transporte\nImplanté un panel semanal de KPI para la dirección","Supervisé un equipo de preparación y embalaje de 12 personas\nReduje el absentismo a la mitad con turnos más equitativos"],degree:"Máster",field:"Administración de Empresas (MBA)",education:"Módulos de operaciones y cadena de suministro con distinción."},
driver:{job:"Conductor Profesional",summary:"Conductor profesional con 9 años en furgonetas, minibuses y camiones ligeros en Santiago y rutas entre islas. Historial limpio, cuidadoso con la carga y disponible para turnos.",skills:["Conducción defensiva","Planificación de rutas","Revisión de vehículos","Manipulación de carga","Navegación GPS","Mecánica básica"],languages:["Portugués (nativo)","Criollo caboverdiano (nativo)"],roles:["Realicé más de 120 entregas diarias en el corredor Praia–Assomada\nCero accidentes o reclamaciones de carga en 4 años\nRevisé a diario neumáticos, líquidos y luces","Conduje rutas regulares con más de 40 pasajeros al día\nConcilié tarifas y gestioné pagos en efectivo"],degree:"Permiso B + C",field:"Conducción Profesional",education:"Permiso limpio, sin puntos ni infracciones hasta la fecha."},
chef:{job:"Chef / Cocinero",summary:"Jefe de partida con 6 años en cocinas de resorts: servicios para 200 comensales, pescado fresco y clásicos caboverdianos junto a menús internacionales. Certificado HACCP y sereno en horas punta.",skills:["Cocina caboverdiana","Pescados y mariscos","Parrilla y carta","HACCP y seguridad alimentaria","Control de existencias","Coste de menús","Formación de equipos"],languages:["Portugués (nativo)","Inglés (fluido)","Francés (básico)"],roles:["Dirigí la sección de parrilla en cenas diarias para 200 comensales\nReduje el desperdicio alimentario un 18% con platos del día y excedentes\nFormé a 3 ayudantes hasta que trabajaron de forma autónoma","Preparé almuerzos a la minuta para 120 comensales\nGestioné registros HACCP y entregas de proveedores"],degree:"Curso profesional",field:"Artes Culinarias",education:"Certificación HACCP; mejor nota práctica de la promoción."},
electrician:{job:"Electricista",summary:"Electricista autorizado con 7 años en instalaciones domésticas, comerciales y hoteleras de hasta 400 V. Historial de seguridad limpio, diagnóstico rápido de averías y documentación ordenada.",skills:["Instalaciones domésticas","Instalaciones comerciales","Diagnóstico de averías","Cuadros eléctricos","Fundamentos solares FV","Normativa de seguridad","Lectura de esquemas"],languages:["Portugués (nativo)","Criollo caboverdiano (nativo)"],roles:["Realicé instalaciones en más de 60 viviendas y 8 locales comerciales al año\nRespuesta media a averías inferior a 4 horas\nCero incidentes de seguridad en 4 años","Ejecuté la instalación inicial y final en un proyecto de 120 viviendas\nTendido y canalización de cables en alas de hotel"],degree:"Certificado profesional",field:"Instalación Eléctrica",education:"Instalador autorizado; certificación de baja tensión."},
cashier:{job:"Cajero/a",summary:"Cajero/a con 3 años en supermercados y gasolineras con gran actividad. Cuadres exactos, colas ágiles y detección de fraude en devoluciones antes de procesarlas.",skills:["Sistemas TPV","Gestión de efectivo","Pagos con tarjeta","Conciliación","Prevención de pérdidas","Atención al cliente"],languages:["Portugués (nativo)","Inglés (conversacional)"],roles:["Procesé más de 1.000 transacciones semanales, con diferencias inferiores al 0,1%\nFormé a 5 cajeros nuevos en TPV y cierre de caja\nAscendí a cajero principal en turnos de fin de semana","Apoyé la caja en horas punta, reposición y presentación de productos"],degree:"Secundaria",field:"Humanidades",education:"Distinción en Matemáticas y formación en manejo de efectivo."},
"security-guard":{job:"Guardia de Seguridad",summary:"Guardia de seguridad con 5 años en hoteles, eventos e instalaciones industriales, de día y de noche. Habilitado, sereno ante incidentes y meticuloso con los informes.",skills:["Control de accesos","Rondas y CCTV","Informes de incidentes","Seguridad de multitudes","Primeros auxilios básicos","Resolución de conflictos"],languages:["Portugués (nativo)","Criollo caboverdiano (nativo)","Inglés (básico)"],roles:["Cubrió el turno nocturno en un centro logístico con 40 movimientos de vehículos por noche\nRegistré todos los incidentes y realicé entregas por escrito\nCero pérdidas atribuibles al puesto en 3 años","Controlé multitudes en eventos de hasta 3.000 personas\nRevisé bolsos y organicé accesos en las horas de mayor entrada"],degree:"Certificado profesional",field:"Seguridad Privada",education:"Vigilante habilitado; certificado de primeros auxilios."},
hairdresser:{job:"Peluquero/a / Barbero",summary:"Peluquero/a con 5 años en salones concurridos de Mindelo: cortes, color, trenzas y barbería. 70% de reservas repetidas y clientes que reservan con un mes de antelación.",skills:["Cortes de mujer y hombre","Color y balayage","Trenzado","Barbería","Asesoramiento al cliente","Venta minorista"],languages:["Portugués (nativo)","Criollo caboverdiano (nativo)","Inglés (básico)"],roles:["Atendí a 14–18 clientes al día; el 70% reservó de nuevo antes de salir\nEspecialista en balayage, tratamientos y extensiones\nAumenté las ventas minoristas un 25% tras formación de producto","Asistí a estilistas sénior en champú, secado y tratamientos\nAtendí sábados sin cita en solitario y se formó lista de espera"],degree:"Certificado profesional",field:"Peluquería",education:"Mejores notas prácticas; distinción en teoría del color."},
"project-manager":{job:"Director de Proyectos",summary:"Director de proyectos con 8 años entregando proyectos de TI y operaciones de 200.000 a 1,5 M€. Cumplimiento del 90% de plazos en más de 25 lanzamientos y dominio tanto de dirección como de ejecución.",skills:["Agile / Scrum","Presupuestos y previsiones","Gestión de partes interesadas","Gestión de riesgos","Jira / MS Project","Selección de proveedores"],languages:["Portugués (nativo)","Inglés (profesional)","Francés (básico)"],roles:["Entregué una migración de facturación de 900.000 €, 2 semanas antes del plazo\nLideré un equipo multifuncional de 18 personas entre 3 proveedores\nInformé mensualmente al comité de dirección","Coordiné más de 30 lanzamientos de clientes (web, aplicaciones y campañas)\nReduje retrasos en cambios mediante planificación semanal"],degree:"Máster",field:"Dirección de Proyectos",education:"Plan de estudios alineado con PMP; proyecto final calificado con 19/20.",projectNames:["Programa de Despliegue Insular"],projects:["Coordiné el despliegue en 5 islas y formé a más de 200 usuarios locales."]}
},
fr:{
marketing:{job:"Spécialiste marketing",summary:"Spécialiste marketing avec plus de 4 ans d’expérience dans le développement de marques locales via les réseaux sociaux, les contenus et l’email. Je transforme de petits budgets en engagement et ventes mesurables, avec créativité et dans les délais.",skills:["Réseaux sociaux","Marketing de contenu","SEO","Google Analytics","Canva","Rédaction publicitaire","Publicités Meta","Email marketing"],languages:["Portugais (langue maternelle)","Anglais (courant)","Français (notions)"],roles:["Engagement Instagram augmenté de 80 % en 6 mois\nCampagnes payantes gérées avec un ROAS moyen de 3×\nContenu hebdomadaire du blog ayant accru le trafic organique de 45 %","Soutien aux promotions saisonnières et événements en magasin\nListe de diffusion développée à plus de 2 000 abonnés"],degree:"Licence",field:"Marketing et communication",education:"Mémoire sur le marketing des réseaux sociaux pour les PME locales.",projectNames:["Bootcamp des entreprises locales"],projects:["Formateur bénévole ayant accompagné plus de 30 petites entreprises sur les bases d’Instagram."]},
teacher:{job:"Enseignant",summary:"Enseignant du primaire avec 6 ans d’expérience pour accompagner les enfants en lecture, écriture et mathématiques. Reconnu pour des cours patients et structurés et une communication étroite avec les familles.",skills:["Préparation des cours","Gestion de classe","Apprentissage de la lecture","Évaluation","Communication avec les parents","Éducation inclusive"],languages:["Portugais (langue maternelle)","Créole capverdien (langue maternelle)","Anglais (courant)","Français (notions)"],roles:["Taux de réussite en lecture en CE2 passé de 62 % à 81 %\nGroupes quotidiens de phonétique mis en place ; les élèves en difficulté ont rattrapé leur retard en un trimestre\nInformations hebdomadaires aux parents par cahier et réunions","Soutien aux cours de classes de 28 élèves\nAnimation d’ateliers de mathématiques en petits groupes"],degree:"Licence",field:"Éducation de base",education:"Mémoire final : fluidité de lecture précoce dans des classes multilingues."},
developer:{job:"Développeur frontend",summary:"Développeur frontend avec plus de 3 ans d’expérience dans la création d’applications web rapides et accessibles avec React et TypeScript. Attaché à la performance, aux composants clairs et aux livraisons hebdomadaires.",skills:["TypeScript","React","Next.js","Tailwind CSS","Node.js","API REST","Git","Tests","Accessibilité"],languages:["Portugais (langue maternelle)","Anglais (professionnel)"],roles:["Refonte du paiement sous Next.js : conversion +18 %, LCP ramené à 1,9 s\nBibliothèque de composants partagée adoptée par 4 développeurs\nAccompagnement de 2 développeurs juniors lors des revues de code","Livraison de 12 sites clients (e-commerce, réservations, portfolios)\nScore Lighthouse moyen supérieur à 95 sur les projets"],degree:"Licence",field:"Informatique",education:"Spécialisation en technologies web.",projectNames:["QuickCV.cv","API de tâches"],projects:["Créateur de CV avec aperçu en direct, PDF générés et liens de partage. Développé avec Next.js et Supabase.","API REST avec authentification, limitation de débit et documentation OpenAPI."]},
administrator:{job:"Assistant administratif",summary:"Assistant administratif avec 5 ans d’expérience pour assurer le bon fonctionnement de bureaux très actifs : agendas, documents, fournisseurs et données. Rigoureux, discret et imperturbable.",skills:["Microsoft Office","Google Workspace","Planification","Saisie de données","Facturation","Gestion des dossiers","Service client"],languages:["Portugais (langue maternelle)","Anglais (courant)"],roles:["Gestion des agendas et de la logistique des réunions d’une équipe de 14 personnes\nTraitement de plus de 300 documents par mois sans observation d’audit\nSuivi des factures fournisseurs dans des tableurs","Premier interlocuteur de plus de 100 clients par jour\nSoutien aux clôtures de caisse et audits de nuit, toujours équilibrés"],degree:"Secondaire",field:"Sciences humaines",education:"Cours d’administration de bureau suivis pendant la dernière année."},
designer:{job:"Graphiste",summary:"Graphiste avec 4 ans d’expérience dans la création d’identités de marque, d’emballages et de contenus sociaux pour des clients capverdiens et européens. Je conçois des systèmes cohérents, pas des créations isolées.",skills:["Figma","Photoshop","Illustrator","Identité de marque","Typographie","Design pour réseaux sociaux","Design imprimé"],languages:["Portugais (langue maternelle)","Anglais (courant)","Français (conversationnel)"],roles:["Création de systèmes d’identité pour plus de 15 marques, du logo à l’emballage\nModèles sociaux ayant doublé l’engagement des clients\nDirection artistique de séances photo produit pour des lancements e-commerce","Production quotidienne de contenus sociaux en 3 langues\nContrôle prépresse des impressions grand format"],degree:"Certificat",field:"Design graphique",education:"Portfolio élu meilleur de la promotion.",projectNames:["Refonte Café Maré"],projects:["Refonte complète : identité, gobelets, signalétique et menus."]},
sales:{job:"Commercial",summary:"Commercial B2B avec 5 ans d’expérience dans la vente de services aux hôtels, commerces et bureaux de Santiago. Résultats régulièrement supérieurs aux objectifs : 112 % en moyenne sur 3 ans.",skills:["Vente B2B","Négociation","CRM (HubSpot)","Gestion de comptes","Devis commerciaux","Formation produit"],languages:["Portugais (langue maternelle)","Anglais (courant)","Français (notions)"],roles:["Objectif annuel atteint à 112 % en 2023 et 2024\nOuverture de plus de 40 comptes hôteliers et commerces\nDélai des devis réduit de 48 h à la journée même","Meilleur vendeur du service pendant deux trimestres consécutifs\nParticipation au lancement d’un programme de fidélité (2 000 membres en 6 mois)"],degree:"Licence",field:"Gestion d’entreprise",education:"Mémoire sur les techniques de vente au détail dans les marchés insulaires."},
nurse:{job:"Infirmier diplômé",summary:"Infirmier avec 5 ans d’expérience en soins médico-chirurgicaux et aux urgences. Calme sous pression, rigoureux dans les traitements et dossiers, apprécié des patients et des familles.",skills:["Soins aux patients","Administration des médicaments","Perfusion IV","Triage","Soins des plaies","Dossiers patients","Certifié BLS"],languages:["Portugais (langue maternelle)","Créole capverdien (langue maternelle)","Anglais (conversationnel)"],roles:["Prise en charge de 8 à 10 patients par service, dont surveillance postopératoire\nAucune erreur médicamenteuse en 3 ans grâce aux audits de double contrôle\nTutorat de 4 infirmiers nouvellement diplômés","Triage de plus de 30 patients par jour en période de pointe\nSoutien aux protocoles de traumatologie et d’urgence cardiaque"],degree:"Licence",field:"Soins infirmiers",education:"Inscrit à l’Ordem dos Enfermeiros. Certifications BLS/ACLS."},
accountant:{job:"Comptable",summary:"Comptable avec 6 ans d’expérience en PME et en appui à l’audit : clôtures mensuelles, TVA et paie pour plus de 40 entreprises. Précis au centime et serein face aux échéances.",skills:["Rapports financiers","TVA et fiscalité","Paie","Rapprochements","Excel avancé","Primavera","Assistance audit"],languages:["Portugais (langue maternelle)","Anglais (professionnel)"],roles:["Clôtures mensuelles pour plus de 40 clients PME, toujours dans les délais\nDéclarations de TVA rapprochées sans pénalité en 2024\nDélai de clôture réduit de 12 à 7 jours grâce à des listes de contrôle","Clôtures de caisse et rapprochements bancaires quotidiens sur 3 sites\nTraitement de plus de 200 factures fournisseurs par mois"],degree:"Licence",field:"Comptabilité et finance",education:"Formation préparatoire aux normes comptables nationales (SNCR)."},
engineer:{job:"Ingénieur civil",summary:"Ingénieur civil avec 7 ans d’expérience dans la réalisation de routes, réseaux d’eau et bâtiments à Santiago et Sal. Gestion de chantiers, budgets et sous-traitants en toute sécurité et dans les délais.",skills:["Gestion de projet","AutoCAD","Supervision de chantier","Budgétisation","Réseaux d’eau","Santé et sécurité","Appels d’offres"],languages:["Portugais (langue maternelle)","Anglais (courant)","Français (notions)"],roles:["Livraison d’une réhabilitation routière de 2,4 M€, avec 6 semaines d’avance\nCoordination d’une équipe de chantier de 45 personnes, sans accident avec arrêt\nDéchets de matériaux réduits de 12 % grâce à une nouvelle planification des commandes","Conception du drainage de 3 zones municipales (réseau de 8 km)\nPlans d’exécution AutoCAD pour plus de 20 structures"],degree:"Master",field:"Génie civil",education:"Spécialisation en hydraulique. Membre de l’Ordem dos Engenheiros."},
"customer-service":{job:"Conseiller clientèle",summary:"Conseiller clientèle avec 4 ans d’expérience dans le tourisme et les télécommunications. Satisfaction de 96 %, calme lors des appels difficiles et maîtrise PT/EN/FR ; les clients demandent à me parler.",skills:["Assistance clientèle","Gestion des réclamations","Chat en direct","Systèmes CRM","Écoute active","Désamorçage des conflits"],languages:["Portugais (langue maternelle)","Anglais (courant)","Français (courant)","Allemand (notions)"],roles:["Satisfaction de 96 % sur plus de 3 000 contacts (téléphone, chat, email)\nRésolution de 88 % des demandes dès le premier contact\nFormation de 6 nouveaux agents aux techniques de désescalade","Traitement de plus de 60 demandes de facturation par jour, moins de 2 % d’escalades\nPassage de la vente en magasin au support téléphonique en 8 mois"],degree:"Secondaire",field:"Sciences humaines",education:"Prix d’excellence du service client en dernière année."},
student:{job:"Étudiant / Premier emploi",summary:"Étudiant en gestion (3e année) à la recherche d’un premier stage. Organisé, à l’aise avec Excel et les réseaux sociaux, avec une expérience en bénévolat et projets collectifs.",skills:["Microsoft Excel","Réseaux sociaux","Recherche","Travail d’équipe","Canva","Soutien événementiel","Saisie de données"],languages:["Portugais (langue maternelle)","Anglais (courant)"],roles:["Participation à l’organisation de 5 événements communautaires réunissant plus de 200 personnes\nGestion du bureau d’inscription et des listes dans Excel","Direction d’une équipe de 5 personnes ; plan de campagne noté 18/20\nRépartition des tâches de recherche, budget et présentation"],degree:"Licence (en cours)",field:"Administration des entreprises",education:"Moyenne de 15/20. Spécialisation marketing et entrepreneuriat.",projectNames:["Marché étudiant"],projects:["Organisation d’un marché étudiant et recrutement de 12 exposants."]},
receptionist:{job:"Réceptionniste",summary:"Réceptionniste avec 3 ans d’expérience en hôtels et cliniques : première voix rassurante de l’établissement. Enregistrements rapides, réservations précises et clients qui se souviennent de mon nom.",skills:["Accueil","Systèmes PMS et réservation","Standard téléphonique","Arrivées et départs","Gestion de caisse","Relation client"],languages:["Portugais (langue maternelle)","Anglais (courant)","Français (conversationnel)","Allemand (notions)"],roles:["Premier contact de plus de 80 clients par jour en PT/EN/FR\nErreurs d’enregistrement inférieures à 1 % selon les audits\nAppui aux audits de nuit et à l’équilibrage de caisse","Planification de plus de 40 rendez-vous par jour ; rappels réduisant les absences de 30 %"],degree:"Formation professionnelle",field:"Tourisme et hôtellerie",education:"Spécialisation en opérations de réception."},
manager:{job:"Responsable des opérations",summary:"Responsable des opérations avec 8 ans d’expérience à la tête d’équipes logistiques et de services (jusqu’à 35 personnes, budgets de 1,2 M€). J’identifie les blocages, améliore les processus et apporte des résultats.",skills:["Leadership d’équipe","Gestion budgétaire","Amélioration des processus","Reporting KPI","Fournisseurs et achats","Gestion du changement"],languages:["Portugais (langue maternelle)","Anglais (professionnel)"],roles:["Gestion de 32 collaborateurs et d’un budget opérationnel annuel de 1,2 M€\nCoûts de livraison réduits de 14 % après renégociation des contrats transporteurs\nLancement d’un tableau de bord KPI hebdomadaire pour la direction","Supervision d’une équipe de préparation et d’emballage de 12 personnes\nAbsentéisme divisé par deux grâce à des plannings plus équitables"],degree:"Master",field:"Administration des entreprises (MBA)",education:"Modules d’opérations et de chaîne logistique validés avec distinction."},
driver:{job:"Chauffeur professionnel",summary:"Chauffeur professionnel avec 9 ans d’expérience en fourgonnettes, minibus et petits camions à Santiago et sur les liaisons inter-îles. Dossier irréprochable, soin des marchandises et disponibilité en horaires décalés.",skills:["Conduite préventive","Planification d’itinéraires","Contrôle des véhicules","Manutention des marchandises","Navigation GPS","Mécanique de base"],languages:["Portugais (langue maternelle)","Créole capverdien (langue maternelle)"],roles:["Plus de 120 livraisons quotidiennes sur l’axe Praia–Assomada\nAucun accident ni litige de marchandises en 4 ans\nContrôles quotidiens des pneus, fluides et feux","Conduite de lignes régulières de plus de 40 passagers par jour\nRapprochement des recettes et gestion des paiements en espèces"],degree:"Permis B + C",field:"Conduite professionnelle",education:"Permis sans point ni infraction à ce jour."},
chef:{job:"Chef de cuisine",summary:"Chef de partie avec 6 ans d’expérience en cuisine de resort : services de 200 couverts, poissons frais et classiques capverdiens, ainsi que menus internationaux. Certifié HACCP et calme en plein service.",skills:["Cuisine capverdienne","Poissons et fruits de mer","Grillades et carte","HACCP et sécurité alimentaire","Gestion des stocks","Calcul du coût des menus","Formation d’équipe"],languages:["Portugais (langue maternelle)","Anglais (courant)","Français (notions)"],roles:["Responsabilité du poste grill pour des dîners quotidiens de 200 couverts\nGaspillage alimentaire réduit de 18 % grâce aux suggestions du jour et aux surplus\nFormation de 3 commis jusqu’à l’autonomie sur leur poste","Préparation et cuisson à la minute de déjeuners de 120 couverts\nGestion des registres HACCP et des livraisons fournisseurs"],degree:"Formation professionnelle",field:"Arts culinaires",education:"Certification HACCP ; meilleure note pratique de la promotion."},
electrician:{job:"Électricien",summary:"Électricien qualifié avec 7 ans d’expérience en installations domestiques, commerciales et hôtelières jusqu’à 400 V. Aucun incident de sécurité, diagnostic rapide des pannes et dossiers soignés.",skills:["Câblage résidentiel","Installations commerciales","Diagnostic de panne","Tableaux électriques","Bases du solaire photovoltaïque","Normes de sécurité","Lecture de schémas"],languages:["Portugais (langue maternelle)","Créole capverdien (langue maternelle)"],roles:["Installations dans plus de 60 logements et 8 sites commerciaux par an\nTemps moyen d’intervention inférieur à 4 heures\nAucun incident de sécurité en 4 ans","Travaux électriques de première et deuxième phase sur un projet de 120 logements\nTirage et cheminement des câbles dans les ailes d’un hôtel"],degree:"Certificat professionnel",field:"Installation électrique",education:"Installateur agréé ; certification basse tension."},
cashier:{job:"Caissier",summary:"Caissier avec 3 ans d’expérience dans des supermarchés et stations-service très fréquentés. Caisse exacte au centime, files fluides et détection des fraudes au remboursement avant validation.",skills:["Systèmes de caisse","Gestion des espèces","Paiements par carte","Rapprochement","Prévention des pertes","Service client"],languages:["Portugais (langue maternelle)","Anglais (conversationnel)"],roles:["Plus de 1 000 transactions par semaine, écarts de caisse inférieurs à 0,1 %\nFormation de 5 nouveaux caissiers aux systèmes POS et clôtures\nPromotion au poste de caissier principal les week-ends","Renfort en caisse aux heures de pointe, réassort et présentation des rayons"],degree:"Secondaire",field:"Sciences humaines",education:"Mention en mathématiques ; formation à la gestion des espèces."},
"security-guard":{job:"Agent de sécurité",summary:"Agent de sécurité avec 5 ans d’expérience dans les hôtels, événements et sites industriels, de jour comme de nuit. Agréé, calme en cas d’incident et rigoureux dans les rapports.",skills:["Contrôle d’accès","Rondes et vidéosurveillance","Rapports d’incident","Sécurité des foules","Premiers secours de base","Résolution des conflits"],languages:["Portugais (langue maternelle)","Créole capverdien (langue maternelle)","Anglais (notions)"],roles:["Poste de nuit dans un dépôt logistique : 40 mouvements de véhicules par nuit\nTous les incidents consignés et transmis par écrit\nAucune perte attribuée au poste en 3 ans","Gestion des foules lors d’événements jusqu’à 3 000 personnes\nContrôle des sacs et organisation des files d’entrée aux heures de pointe"],degree:"Certificat professionnel",field:"Sécurité privée",education:"Agent agréé ; certification de premiers secours."},
hairdresser:{job:"Coiffeur / Barbier",summary:"Coiffeur avec 5 ans d’expérience dans des salons fréquentés de Mindelo : coupes, coloration, tresses et barbering. 70 % de réservations répétées, certains clients réservant un mois à l’avance.",skills:["Coupes femmes et hommes","Coloration et balayage","Tressage","Barbering","Conseil client","Vente au détail"],languages:["Portugais (langue maternelle)","Créole capverdien (langue maternelle)","Anglais (notions)"],roles:["14 à 18 clients par jour ; 70 % reprennent rendez-vous avant de partir\nSpécialiste balayage, soins et extensions\nVentes de produits en hausse de 25 % après formation","Assistance aux stylistes seniors : shampoing, brushing et soins\nGestion autonome des samedis sans rendez-vous, avec liste d’attente"],degree:"Certificat professionnel",field:"Coiffure",education:"Meilleures notes pratiques ; distinction en théorie des couleurs."},
"project-manager":{job:"Chef de projet",summary:"Chef de projet avec 8 ans d’expérience dans la livraison de projets informatiques et opérationnels de 200 k€ à 1,5 M€. 90 % de livraisons dans les délais sur plus de 25 lancements, à l’aise avec les comités de direction comme avec les équipes.",skills:["Agile / Scrum","Budgets et prévisions","Gestion des parties prenantes","Gestion des risques","Jira / MS Project","Sélection des fournisseurs"],languages:["Portugais (langue maternelle)","Anglais (professionnel)","Français (notions)"],roles:["Migration du système de facturation (900 k€) livrée avec 2 semaines d’avance\nDirection d’une équipe pluridisciplinaire de 18 personnes chez 3 fournisseurs\nReporting mensuel au comité de pilotage et à la direction","Coordination de plus de 30 lancements clients (web, application, campagnes)\nRéduction des retards de demandes de changement grâce à une planification hebdomadaire"],degree:"Master",field:"Gestion de projet",education:"Programme aligné sur le PMP ; projet final noté 19/20.",projectNames:["Programme de déploiement insulaire"],projects:["Coordination du déploiement sur 5 îles et formation de plus de 200 utilisateurs locaux."]}
},
bn:{
marketing:{job:"মার্কেটিং বিশেষজ্ঞ",summary:"সোশ্যাল মিডিয়া, কনটেন্ট ও ইমেইলের মাধ্যমে স্থানীয় ব্র্যান্ডের প্রসারে ৪ বছরের বেশি অভিজ্ঞতাসম্পন্ন মার্কেটিং বিশেষজ্ঞ। সীমিত বাজেটকে সৃজনশীলভাবে পরিমাপযোগ্য এনগেজমেন্ট ও বিক্রয়ে রূপ দিই এবং সময়মতো কাজ শেষ করি।",skills:["সোশ্যাল মিডিয়া","কনটেন্ট মার্কেটিং","SEO","Google Analytics","Canva","কপিরাইটিং","Meta Ads","ইমেইল মার্কেটিং"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)","ফরাসি (প্রাথমিক)"],roles:["৬ মাসে Instagram এনগেজমেন্ট ৮০% বাড়িয়েছি\nগড়ে ৩× ROAS-সহ পেইড ক্যাম্পেইন পরিচালনা করেছি\nসাপ্তাহিক ব্লগ কনটেন্টে অর্গানিক ট্রাফিক ৪৫% বেড়েছে","মৌসুমি প্রচার ও স্টোর ইভেন্টে সহায়তা করেছি\nইমেইল তালিকায় ২,০০০-এর বেশি সাবস্ক্রাইবার যুক্ত করেছি"],degree:"স্নাতক",field:"মার্কেটিং ও যোগাযোগ",education:"স্থানীয় ক্ষুদ্র ও মাঝারি প্রতিষ্ঠানের জন্য সোশ্যাল মিডিয়া মার্কেটিং নিয়ে থিসিস।",projectNames:["স্থানীয় ব্যবসা বুটক্যাম্প"],projects:["৩০টির বেশি ছোট ব্যবসাকে Instagram-এর প্রাথমিক ব্যবহার শেখাতে স্বেচ্ছাসেবী প্রশিক্ষক হিসেবে সহায়তা করেছি।"]},
teacher:{job:"স্কুলশিক্ষক",summary:"পড়াশোনা, লেখা ও গণিত শেখাতে ৬ বছরের অভিজ্ঞতাসম্পন্ন প্রাথমিক শিক্ষক। ধৈর্যশীল ও পরিকল্পিত পাঠদান এবং অভিভাবকদের সঙ্গে নিয়মিত যোগাযোগের জন্য পরিচিত।",skills:["পাঠ পরিকল্পনা","শ্রেণিকক্ষ ব্যবস্থাপনা","প্রাথমিক সাক্ষরতা","মূল্যায়ন","অভিভাবক যোগাযোগ","অন্তর্ভুক্তিমূলক শিক্ষা"],languages:["পর্তুগিজ (মাতৃভাষা)","কেপ ভার্দিয়ান ক্রেওল (মাতৃভাষা)","ইংরেজি (সাবলীল)","ফরাসি (প্রাথমিক)"],roles:["তৃতীয় শ্রেণির পড়ার পরীক্ষায় পাসের হার ৬২% থেকে ৮১%-এ উন্নীত করেছি\nপ্রতিদিনের ধ্বনিতত্ত্বের ছোট দল চালু করেছি; দুর্বল শিক্ষার্থীরা এক টার্মে ঘাটতি পূরণ করেছে\nক্লাস নোটবুক ও বৈঠকের মাধ্যমে অভিভাবকদের সাপ্তাহিক আপডেট দিয়েছি","২৮ জন শিক্ষার্থীর ক্লাসে পাঠদানে সহায়তা করেছি\nছোট দলে গণিতের অতিরিক্ত সহায়তা কার্যক্রম পরিচালনা করেছি"],degree:"স্নাতক",field:"প্রাথমিক শিক্ষা",education:"চূড়ান্ত গবেষণা: বহুভাষিক শ্রেণিকক্ষে প্রাথমিক পর্যায়ের সাবলীল পাঠ।"},
developer:{job:"ফ্রন্টএন্ড ডেভেলপার",summary:"React ও TypeScript দিয়ে দ্রুত ও সহজে ব্যবহারযোগ্য ওয়েব অ্যাপ তৈরিতে ৩ বছরের বেশি অভিজ্ঞতাসম্পন্ন ফ্রন্টএন্ড ডেভেলপার। পারফরম্যান্স, পরিচ্ছন্ন কম্পোনেন্ট ও সাপ্তাহিক রিলিজে গুরুত্ব দিই।",skills:["TypeScript","React","Next.js","Tailwind CSS","Node.js","REST API","Git","টেস্টিং","অ্যাক্সেসিবিলিটি"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (পেশাগত)"],roles:["Next.js-এ চেকআউট নতুনভাবে তৈরি করেছি—কনভার্সন ১৮% বেড়েছে, LCP ১.৯ সেকেন্ডে নেমেছে\n৪ জন ডেভেলপার ব্যবহার করেন এমন শেয়ারড কম্পোনেন্ট লাইব্রেরি তৈরি করেছি\nকোড রিভিউয়ের মাধ্যমে ২ জন জুনিয়র ডেভেলপারকে মেন্টর করেছি","ই-কমার্স, বুকিং ও পোর্টফোলিওসহ ১২টি ক্লায়েন্ট ওয়েবসাইট তৈরি করেছি\nপ্রকল্পগুলোতে গড় Lighthouse স্কোর ৯৫-এর বেশি"],degree:"স্নাতক",field:"কম্পিউটার বিজ্ঞান",education:"ওয়েব প্রযুক্তিতে বিশেষায়ন।",projectNames:["QuickCV.cv","Todo API"],projects:["লাইভ প্রিভিউ, তৈরি করা PDF ও শেয়ার লিংকসহ CV বিল্ডার। Next.js ও Supabase দিয়ে তৈরি।","অথেনটিকেশন, রেট লিমিটিং ও OpenAPI ডকুমেন্টেশনসহ REST API।"]},
administrator:{job:"প্রশাসনিক সহকারী",summary:"ব্যস্ত অফিসের কাজ সুশৃঙ্খল রাখতে ৫ বছরের অভিজ্ঞতাসম্পন্ন প্রশাসনিক সহকারী—ক্যালেন্ডার, নথি, সরবরাহকারী ও ডেটা ব্যবস্থাপনায় দক্ষ। নির্ভুল, বিচক্ষণ ও চাপের মধ্যেও শান্ত।",skills:["Microsoft Office","Google Workspace","সময়সূচি তৈরি","ডেটা এন্ট্রি","ইনভয়েসিং","রেকর্ড ব্যবস্থাপনা","গ্রাহকসেবা"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)"],roles:["১৪ সদস্যের দলের ক্যালেন্ডার ও মিটিংয়ের আয়োজন পরিচালনা করেছি\nপ্রতি মাসে ৩০০-এর বেশি নথি প্রক্রিয়াকরণ করেছি, অডিটে কোনো আপত্তি আসেনি\nস্প্রেডশিটে সরবরাহকারীর ইনভয়েস ট্র্যাক করেছি","প্রতিদিন ১০০-এর বেশি অতিথির প্রথম যোগাযোগের দায়িত্ব পালন করেছি\nক্যাশ ক্লোজিং ও রাতের অডিটে সহায়তা করেছি; হিসাব সবসময় মিলেছে"],degree:"মাধ্যমিক",field:"মানবিক বিভাগ",education:"শেষ বর্ষের পাশাপাশি অফিস প্রশাসনের কোর্স করেছি।"},
designer:{job:"গ্রাফিক ডিজাইনার",summary:"কেপ ভার্দে ও ইউরোপের ক্লায়েন্টদের জন্য ব্র্যান্ড পরিচিতি, প্যাকেজিং ও সোশ্যাল কনটেন্ট তৈরিতে ৪ বছরের অভিজ্ঞতাসম্পন্ন গ্রাফিক ডিজাইনার। বিচ্ছিন্ন ডিজাইনের বদলে সমন্বিত ভিজ্যুয়াল সিস্টেম তৈরি করি।",skills:["Figma","Photoshop","Illustrator","ব্র্যান্ড পরিচিতি","টাইপোগ্রাফি","সোশ্যাল মিডিয়া ডিজাইন","প্রিন্ট ডিজাইন"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)","ফরাসি (কথোপকথন)"],roles:["লোগো থেকে প্যাকেজিং পর্যন্ত ১৫টির বেশি ব্র্যান্ডের পরিচিতি সিস্টেম ডিজাইন করেছি\nসোশ্যাল টেমপ্লেটে ক্লায়েন্ট এনগেজমেন্ট ২ গুণ হয়েছে\nই-কমার্স লঞ্চের জন্য পণ্যের ফটোশুটের আর্ট ডিরেকশন দিয়েছি","৩টি ভাষায় প্রতিদিনের সোশ্যাল কনটেন্ট তৈরি করেছি\nবড় আকারের প্রিন্টের আগে প্রি-প্রেস ফাইল পরীক্ষা করেছি"],degree:"সার্টিফিকেট",field:"গ্রাফিক ডিজাইন",education:"ব্যাচের সেরা পোর্টফোলিও হিসেবে নির্বাচিত।",projectNames:["Café Maré পুনরায় ব্র্যান্ডিং"],projects:["সম্পূর্ণ রিব্র্যান্ডিং: পরিচিতি, কাপ, সাইনবোর্ড ও মেনু ডিজাইন।"]},
sales:{job:"বিক্রয় প্রতিনিধি",summary:"সান্তিয়াগোর হোটেল, খুচরা ব্যবসা ও অফিসে সেবা বিক্রিতে ৫ বছরের অভিজ্ঞতাসম্পন্ন B2B বিক্রয় প্রতিনিধি। ধারাবাহিকভাবে লক্ষ্যমাত্রা ছাড়িয়েছি—৩ বছরে গড়ে ১১২% অর্জন।",skills:["B2B বিক্রয়","দরকষাকষি","CRM (HubSpot)","অ্যাকাউন্ট ব্যবস্থাপনা","কোটেশন","পণ্য প্রশিক্ষণ"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)","ফরাসি (প্রাথমিক)"],roles:["২০২৩ ও ২০২৪ সালে বার্ষিক লক্ষ্যমাত্রার ১১২% অর্জন করেছি\nহোটেল ও রিটেইলে ৪০টির বেশি নতুন অ্যাকাউন্ট যুক্ত করেছি\nকোটেশন দেওয়ার সময় ৪৮ ঘণ্টা থেকে একই দিনে নামিয়েছি","টানা দুই প্রান্তিকে বিভাগে সর্বোচ্চ বিক্রেতা ছিলাম\n৬ মাসে ২,০০০ সদস্যসহ লয়্যালটি প্রোগ্রাম চালুতে সহায়তা করেছি"],degree:"স্নাতক",field:"ব্যবসা ব্যবস্থাপনা",education:"দ্বীপাঞ্চলের বাজারে খুচরা বিক্রয় কৌশল নিয়ে থিসিস।"},
nurse:{job:"নিবন্ধিত নার্স",summary:"মেডিকেল-সার্জিক্যাল ও জরুরি সেবায় ৫ বছরের অভিজ্ঞতাসম্পন্ন নিবন্ধিত নার্স। চাপের মধ্যে শান্ত, ওষুধ ও রেকর্ডে সতর্ক এবং রোগী ও পরিবারের আস্থাভাজন।",skills:["রোগীর সেবা","ওষুধ প্রয়োগ","IV থেরাপি","ট্রায়াজ","ক্ষত পরিচর্যা","রোগীর রেকর্ড","BLS সনদ"],languages:["পর্তুগিজ (মাতৃভাষা)","কেপ ভার্দিয়ান ক্রেওল (মাতৃভাষা)","ইংরেজি (কথোপকথন)"],roles:["প্রতি শিফটে ৮–১০ জন রোগীর সেবা, অস্ত্রোপচার-পরবর্তী পর্যবেক্ষণসহ\n৩ বছরে ওষুধ প্রয়োগে শূন্য ভুল; ডাবল-চেক অডিটে নিশ্চিত\n৪ জন নতুন স্নাতক নার্সকে প্রশিক্ষণ দিয়েছি","ব্যস্ত সময়ে প্রতিদিন ৩০-এর বেশি রোগীর ট্রায়াজ করেছি\nট্রমা ও হৃদ্‌রোগ জরুরি প্রোটোকলে সহায়তা করেছি"],degree:"স্নাতক",field:"নার্সিং",education:"Ordem dos Enfermeiros-এ নিবন্ধিত। BLS/ACLS সনদপ্রাপ্ত।"},
accountant:{job:"হিসাবরক্ষক",summary:"ক্ষুদ্র ও মাঝারি প্রতিষ্ঠানে হিসাব এবং অডিট সহায়তায় ৬ বছরের অভিজ্ঞতাসম্পন্ন হিসাবরক্ষক—মাসিক ক্লোজিং, VAT ও ৪০টির বেশি প্রতিষ্ঠানের বেতন প্রক্রিয়াকরণ। প্রতিটি অঙ্কে নির্ভুল, সময়সীমায় স্থির।",skills:["আর্থিক প্রতিবেদন","VAT ও কর","বেতন প্রক্রিয়াকরণ","রিকনসিলিয়েশন","Excel (উন্নত)","Primavera","অডিট সহায়তা"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (পেশাগত)"],roles:["৪০টির বেশি SME ক্লায়েন্টের মাসিক ক্লোজিং সময়মতো সম্পন্ন করেছি\n২০২৪ সালে কোনো জরিমানা ছাড়াই VAT রিটার্ন মিলিয়েছি\nচেকলিস্ট ব্যবহার করে ক্লোজিং সময় ১২ থেকে ৭ দিনে নামিয়েছি","৩টি প্রতিষ্ঠানের দৈনিক ক্যাশ ক্লোজিং ও ব্যাংক রিকনসিলিয়েশন করেছি\nপ্রতি মাসে ২০০-এর বেশি পেমেন্ট ইনভয়েস সামলেছি"],degree:"স্নাতক",field:"হিসাববিজ্ঞান ও অর্থায়ন",education:"জাতীয় GAAP (SNCR) অনুযায়ী সদস্যপদ-উপযোগী প্রশিক্ষণ।"},
engineer:{job:"সিভিল ইঞ্জিনিয়ার",summary:"সান্তিয়াগো ও সালজুড়ে সড়ক, পানির নেটওয়ার্ক ও ভবন নির্মাণে ৭ বছরের অভিজ্ঞতাসম্পন্ন সিভিল ইঞ্জিনিয়ার। নিরাপদে ও সময়মতো সাইট, বাজেট ও ঠিকাদার পরিচালনা করি।",skills:["প্রকল্প ব্যবস্থাপনা","AutoCAD","সাইট তদারকি","বাজেটিং","পানির নেটওয়ার্ক","স্বাস্থ্য ও নিরাপত্তা","দরপত্র"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)","ফরাসি (প্রাথমিক)"],roles:["২৪ লাখ ইউরোর সড়ক পুনর্বাসন কাজ ৬ সপ্তাহ আগে সম্পন্ন করেছি\n৪৫ সদস্যের সাইট টিম সমন্বয় করেছি; কর্মঘণ্টা হারানো দুর্ঘটনা শূন্য\nঅর্ডার পদ্ধতি বদলে উপকরণের অপচয় ১২% কমিয়েছি","৩টি পৌর এলাকার জন্য ৮ কিমি ড্রেনেজ নেটওয়ার্ক ডিজাইন করেছি\n২০টির বেশি স্থাপনার AutoCAD শপ ড্রয়িং তৈরি করেছি"],degree:"মাস্টার্স",field:"সিভিল ইঞ্জিনিয়ারিং",education:"হাইড্রলিক্সে বিশেষায়ন। Ordem dos Engenheiros-এর সদস্য।"},
"customer-service":{job:"গ্রাহকসেবা প্রতিনিধি",summary:"ভ্রমণ ও টেলিকম সহায়তায় ৪ বছরের অভিজ্ঞতাসম্পন্ন গ্রাহকসেবা প্রতিনিধি। ৯৬% CSAT, কঠিন কলেও শান্ত এবং PT/EN/FR-এ সাবলীল—গ্রাহকেরা নাম ধরে খোঁজেন।",skills:["গ্রাহক সহায়তা","অভিযোগ ব্যবস্থাপনা","লাইভ চ্যাট","CRM সিস্টেম","মনোযোগ দিয়ে শোনা","বিরোধ প্রশমন"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)","ফরাসি (সাবলীল)","জার্মান (প্রাথমিক)"],roles:["ফোন, চ্যাট ও ইমেইলে ৩,০০০-এর বেশি যোগাযোগে ৯৬% CSAT পেয়েছি\nপ্রথম যোগাযোগেই ৮৮% সমস্যা সমাধান করেছি\nবিরোধ প্রশমন স্ক্রিপ্টে ৬ জন নতুন এজেন্টকে প্রশিক্ষণ দিয়েছি","প্রতিদিন ৬০টির বেশি বিলিং প্রশ্ন সামলেছি; ২%-এর কম এসকেলেশন\n৮ মাসে দোকানের কাজ থেকে ফোন সাপোর্টে পদোন্নতি পেয়েছি"],degree:"মাধ্যমিক",field:"মানবিক বিভাগ",education:"শেষ বর্ষে গ্রাহকসেবায় উৎকর্ষ পুরস্কার।"},
student:{job:"শিক্ষার্থী / প্রথম চাকরি",summary:"প্রথম ইন্টার্নশিপের সন্ধানে তৃতীয় বর্ষের ব্যবসায় শিক্ষা শিক্ষার্থী। সংগঠিত, Excel ও সোশ্যাল মিডিয়ায় দ্রুত কাজ করতে পারি; স্বেচ্ছাসেবা ও দলীয় প্রকল্পে অভিজ্ঞতা রয়েছে।",skills:["Microsoft Excel","সোশ্যাল মিডিয়া","গবেষণা","দলগত কাজ","Canva","ইভেন্ট সহায়তা","ডেটা এন্ট্রি"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)"],roles:["২০০-এর বেশি অংশগ্রহণকারীসহ ৫টি কমিউনিটি ইভেন্ট আয়োজন করেছি\nExcel-এ রেজিস্ট্রেশন ডেস্ক ও অংশগ্রহণকারীর তালিকা পরিচালনা করেছি","৫ জনের দল নেতৃত্ব দিয়েছি; ১৮/২০ নম্বর পাওয়া ক্যাম্পেইন পরিকল্পনা জমা দিয়েছি\nগবেষণা, বাজেট ও উপস্থাপনার দায়িত্ব ভাগ করেছি"],degree:"স্নাতক (চলমান)",field:"ব্যবসায় প্রশাসন",education:"GPA ১৫/২০। মার্কেটিং ও উদ্যোক্তা বিষয়ে মনোযোগ।",projectNames:["শিক্ষার্থী বাজার দিবস"],projects:["শিক্ষার্থীদের পরিচালিত বাজার আয়োজন করেছি এবং ১২ জন বিক্রেতা যুক্ত করেছি।"]},
receptionist:{job:"রিসেপশনিস্ট",summary:"হোটেল ও ক্লিনিকে ৩ বছরের অভিজ্ঞতাসম্পন্ন রিসেপশনিস্ট—প্রতিষ্ঠানের প্রথম শান্ত ও পেশাদার যোগাযোগ। দ্রুত চেক-ইন, নির্ভুল বুকিং এবং অতিথিদের মনে রাখার মতো সেবা।",skills:["ফ্রন্ট ডেস্ক","PMS ও বুকিং সিস্টেম","টেলিফোন সুইচবোর্ড","চেক-ইন/আউট","নগদ অর্থ ব্যবস্থাপনা","অতিথি সম্পর্ক"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)","ফরাসি (কথোপকথন)","জার্মান (প্রাথমিক)"],roles:["PT/EN/FR ভাষায় প্রতিদিন ৮০-এর বেশি অতিথির প্রথম যোগাযোগ করেছি\nঅডিট অনুযায়ী চেক-ইন ভুল ১%-এর নিচে রেখেছি\nরাতের অডিট ও ক্যাশ ব্যালেন্সে সহায়তা করেছি","প্রতিদিন ৪০টির বেশি অ্যাপয়েন্টমেন্ট নির্ধারণ করেছি; রিমাইন্ডার কলে অনুপস্থিতি ৩০% কমেছে"],degree:"পেশাগত কোর্স",field:"পর্যটন ও আতিথেয়তা",education:"ফ্রন্ট-অফিস পরিচালনায় বিশেষায়ন।"},
manager:{job:"অপারেশন ম্যানেজার",summary:"লজিস্টিকস ও সার্ভিস টিম পরিচালনায় ৮ বছরের অভিজ্ঞতাসম্পন্ন অপারেশন ম্যানেজার (সর্বোচ্চ ৩৫ জন কর্মী, ১২ লাখ ইউরো বাজেট)। সমস্যা চিহ্নিত করি, প্রক্রিয়া ঠিক করি এবং ফলাফল দেখাই।",skills:["দল নেতৃত্ব","বাজেট ব্যবস্থাপনা","প্রক্রিয়া উন্নয়ন","KPI প্রতিবেদন","সরবরাহকারী ও ক্রয়","পরিবর্তন ব্যবস্থাপনা"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (পেশাগত)"],roles:["৩২ জন কর্মী ও বার্ষিক ১২ লাখ ইউরো অপারেটিং বাজেট পরিচালনা করেছি\nপরিবহন চুক্তি পুনরায় আলোচনা করে ডেলিভারি খরচ ১৪% কমিয়েছি\nপরিচালকদের জন্য সাপ্তাহিক KPI ড্যাশবোর্ড চালু করেছি","১২ জনের পিকিং ও প্যাকিং দল তদারকি করেছি\nন্যায্য শিফট পরিকল্পনায় অনুপস্থিতি অর্ধেকে নামিয়েছি"],degree:"মাস্টার্স",field:"ব্যবসায় প্রশাসন (MBA)",education:"অপারেশন ও সাপ্লাই-চেইন কোর্সে বিশেষ কৃতিত্ব।"},
driver:{job:"পেশাদার চালক",summary:"সান্তিয়াগো ও আন্তদ্বীপ ফেরি রুটে ভ্যান, মিনিবাস ও হালকা ট্রাক চালনায় ৯ বছরের অভিজ্ঞতাসম্পন্ন পেশাদার চালক। দুর্ঘটনামুক্ত রেকর্ড, পণ্যের যত্ন এবং শিফটে কাজের প্রস্তুতি।",skills:["নিরাপদ ড্রাইভিং","রুট পরিকল্পনা","যানবাহন পরীক্ষা","পণ্য পরিবহন","GPS নেভিগেশন","প্রাথমিক মেকানিক্স"],languages:["পর্তুগিজ (মাতৃভাষা)","কেপ ভার্দিয়ান ক্রেওল (মাতৃভাষা)"],roles:["Praia–Assomada রুটে প্রতিদিন ১২০টির বেশি ডেলিভারি করেছি\n৪ বছরে কোনো দুর্ঘটনা বা পণ্যসংক্রান্ত দাবি নেই\nপ্রতিদিন টায়ার, তরল ও লাইট পরীক্ষা করেছি","প্রতিদিন ৪০-এর বেশি যাত্রীসহ নির্ধারিত রুটে মিনিবাস চালিয়েছি\nভাড়া মিলিয়ে নগদ অর্থ পরিচালনা করেছি"],degree:"লাইসেন্স B + C",field:"পেশাদার ড্রাইভিং",education:"এখন পর্যন্ত লাইসেন্সে কোনো পয়েন্ট বা অপরাধ নেই।"},
chef:{job:"শেফ / রাঁধুনি",summary:"রিসোর্টের রান্নাঘরে ৬ বছরের অভিজ্ঞতাসম্পন্ন Chef de Partie—২০০ জনের সার্ভিস, তাজা মাছ, কেপ ভার্দিয়ান খাবার ও আন্তর্জাতিক মেনু। HACCP সনদপ্রাপ্ত এবং ব্যস্ত সময়েও স্থির।",skills:["কেপ ভার্দিয়ান রান্না","সামুদ্রিক খাবার","গ্রিল ও à la carte","HACCP / খাদ্য নিরাপত্তা","স্টক নিয়ন্ত্রণ","মেনু খরচ নির্ধারণ","দল প্রশিক্ষণ"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (সাবলীল)","ফরাসি (প্রাথমিক)"],roles:["প্রতিদিন রাতে ২০০ জনের ডিনার সার্ভিসে গ্রিল বিভাগ পরিচালনা করেছি\nঅতিরিক্ত স্টক দিয়ে দৈনিক বিশেষ পদ তৈরি করে খাবারের অপচয় ১৮% কমিয়েছি\n৩ জন জুনিয়র কমিকে স্বতন্ত্রভাবে বিভাগ পরিচালনায় প্রশিক্ষণ দিয়েছি","১২০ জনের লাঞ্চের প্রস্তুতি ও অর্ডার অনুযায়ী রান্না করেছি\nHACCP লগ ও সরবরাহকারীর ডেলিভারি পরিচালনা করেছি"],degree:"পেশাগত কোর্স",field:"রন্ধনশিল্প",education:"HACCP সনদ; ব্যাচে সর্বোচ্চ ব্যবহারিক নম্বর।"},
electrician:{job:"ইলেকট্রিশিয়ান",summary:"৪০০V পর্যন্ত বাসা, বাণিজ্যিক ও হোটেল ইনস্টলেশনে ৭ বছরের অভিজ্ঞতাসম্পন্ন লাইসেন্সধারী ইলেকট্রিশিয়ান। নিরাপত্তার রেকর্ড পরিষ্কার, দ্রুত ত্রুটি শনাক্ত ও পরিপাটি নথিপত্র।",skills:["আবাসিক ওয়্যারিং","বাণিজ্যিক ইনস্টলেশন","ত্রুটি নির্ণয়","প্যানেল বোর্ড","সোলার PV-এর প্রাথমিক জ্ঞান","নিরাপত্তা বিধি","সার্কিট ডায়াগ্রাম পড়া"],languages:["পর্তুগিজ (মাতৃভাষা)","কেপ ভার্দিয়ান ক্রেওল (মাতৃভাষা)"],roles:["প্রতি বছর ৬০টির বেশি বাসা ও ৮টি বাণিজ্যিক স্থানে ইনস্টলেশন করেছি\nত্রুটির ক্ষেত্রে গড় সাড়া দেওয়ার সময় ৪ ঘণ্টার কম\n৪ বছরে কোনো নিরাপত্তা দুর্ঘটনা নেই","১২০ ইউনিটের আবাসন প্রকল্পে প্রাথমিক ও চূড়ান্ত ওয়্যারিং করেছি\nহোটেলের অংশে কেবল টানা ও কনডুইট স্থাপন করেছি"],degree:"পেশাগত সার্টিফিকেট",field:"ইলেকট্রিক্যাল ইনস্টলেশন",education:"লাইসেন্সধারী ইনস্টলার; লো-ভোল্টেজ সনদ।"},
cashier:{job:"ক্যাশিয়ার",summary:"ব্যস্ত সুপারমার্কেট ও ফুয়েল স্টেশনে ৩ বছরের অভিজ্ঞতাসম্পন্ন ক্যাশিয়ার। নির্ভুল ক্যাশ ব্যালেন্স, দ্রুত লাইন পরিচালনা এবং রিফান্ড জালিয়াতি শনাক্তে দক্ষ।",skills:["POS সিস্টেম","নগদ অর্থ ব্যবস্থাপনা","কার্ড পেমেন্ট","রিকনসিলিয়েশন","ক্ষতি প্রতিরোধ","গ্রাহকসেবা"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (কথোপকথন)"],roles:["সাপ্তাহিক ১,০০০-এর বেশি লেনদেন করেছি; ক্যাশ পার্থক্য ০.১%-এর কম\nPOS ও ক্যাশ ক্লোজিংয়ে ৫ জন নতুন ক্যাশিয়ারকে প্রশিক্ষণ দিয়েছি\nসাপ্তাহিক ছুটির শিফটে লিড ক্যাশিয়ার পদে উন্নীত হয়েছি","ব্যস্ত সময়ে ক্যাশ কাউন্টারে সহায়তা, পণ্য পুনরায় সাজানো ও শেলফ ঠিক করেছি"],degree:"মাধ্যমিক",field:"মানবিক বিভাগ",education:"গণিতে বিশেষ কৃতিত্ব; নগদ অর্থ ব্যবস্থাপনার কোর্স।"},
"security-guard":{job:"নিরাপত্তাকর্মী",summary:"হোটেল, ইভেন্ট ও শিল্পপ্রতিষ্ঠানে দিন-রাত মিলিয়ে ৫ বছরের অভিজ্ঞতাসম্পন্ন নিরাপত্তাকর্মী। লাইসেন্সধারী, ঘটনার সময় শান্ত এবং রিপোর্ট লেখায় অত্যন্ত সতর্ক।",skills:["প্রবেশ নিয়ন্ত্রণ","টহল ও CCTV","ঘটনা প্রতিবেদন","জনসমাগম নিরাপত্তা","প্রাথমিক চিকিৎসা","বিরোধ নিষ্পত্তি"],languages:["পর্তুগিজ (মাতৃভাষা)","কেপ ভার্দিয়ান ক্রেওল (মাতৃভাষা)","ইংরেজি (প্রাথমিক)"],roles:["লজিস্টিকস ডিপোতে রাতের দায়িত্বে প্রতি রাতে ৪০টি যানবাহনের চলাচল পর্যবেক্ষণ করেছি\nসব ঘটনা লিখিতভাবে নথিভুক্ত ও হস্তান্তর করেছি\n৩ বছরে দায়িত্বস্থলে কোনো পণ্য ক্ষতি হয়নি","৩,০০০ জন পর্যন্ত দর্শকের ইভেন্টে ভিড় নিয়ন্ত্রণ করেছি\nব্যস্ত প্রবেশের সময় ব্যাগ পরীক্ষা ও প্রবেশ লেন পরিচালনা করেছি"],degree:"পেশাগত সার্টিফিকেট",field:"বেসরকারি নিরাপত্তা",education:"লাইসেন্সধারী নিরাপত্তাকর্মী; প্রাথমিক চিকিৎসার সনদ।"},
hairdresser:{job:"হেয়ারড্রেসার / নাপিত",summary:"মিন্দেলোর ব্যস্ত সেলুনে ৫ বছরের অভিজ্ঞতাসম্পন্ন হেয়ারড্রেসার—কাটিং, কালার, বেণি ও বারবারিং। ৭০% গ্রাহক পুনরায় বুক করেন; অনেকে এক মাস আগেই সময় নেন।",skills:["নারী ও পুরুষের চুল কাটা","কালার ও বালায়াজ","বেণি করা","বারবারিং","গ্রাহক পরামর্শ","খুচরা বিক্রয়"],languages:["পর্তুগিজ (মাতৃভাষা)","কেপ ভার্দিয়ান ক্রেওল (মাতৃভাষা)","ইংরেজি (প্রাথমিক)"],roles:["প্রতিদিন ১৪–১৮ জন গ্রাহক; ৭০% বের হওয়ার আগে পরবর্তী সময় বুক করেছেন\nবালায়াজ, ট্রিটমেন্ট ও এক্সটেনশনে বিশেষজ্ঞ\nপণ্য প্রশিক্ষণের পর খুচরা বিক্রয় ২৫% বেড়েছে","সিনিয়র স্টাইলিস্টদের শ্যাম্পু, ব্লো-ড্রাই ও ট্রিটমেন্টে সহায়তা করেছি\nশনিবার একাই ওয়াক-ইন গ্রাহক সামলেছি; অপেক্ষমাণ তালিকা তৈরি হয়েছে"],degree:"পেশাগত সার্টিফিকেট",field:"হেয়ারড্রেসিং",education:"ব্যবহারিক পরীক্ষায় সর্বোচ্চ নম্বর; কালার থিওরিতে বিশেষ কৃতিত্ব।"},
"project-manager":{job:"প্রকল্প ব্যবস্থাপক",summary:"আইটি ও অপারেশন প্রকল্পে ২ লাখ থেকে ১৫ লাখ ইউরো পর্যন্ত কাজ সম্পন্ন করার ৮ বছরের অভিজ্ঞতাসম্পন্ন প্রকল্প ব্যবস্থাপক। ২৫টির বেশি লঞ্চে ৯০% সময়মতো ডেলিভারি; বোর্ডরুম ও দৈনন্দিন কাজ—দুই ক্ষেত্রেই দক্ষ।",skills:["Agile / Scrum","বাজেট ও পূর্বাভাস","অংশীজন ব্যবস্থাপনা","ঝুঁকি ব্যবস্থাপনা","Jira / MS Project","সরবরাহকারী নির্বাচন"],languages:["পর্তুগিজ (মাতৃভাষা)","ইংরেজি (পেশাগত)","ফরাসি (প্রাথমিক)"],roles:["৯ লাখ ইউরোর বিলিং সিস্টেম মাইগ্রেশন ২ সপ্তাহ আগে সম্পন্ন করেছি\n৩ সরবরাহকারীর ১৮ সদস্যের ক্রস-ফাংশনাল দল পরিচালনা করেছি\nনির্দেশনা কমিটিতে মাসিক প্রতিবেদন দিয়েছি","ওয়েব, অ্যাপ ও ক্যাম্পেইনসহ ৩০টির বেশি ক্লায়েন্ট লঞ্চ সমন্বয় করেছি\nসাপ্তাহিক পরিকল্পনা চালু করে পরিবর্তন অনুরোধের বিলম্ব কমিয়েছি"],degree:"মাস্টার্স",field:"প্রকল্প ব্যবস্থাপনা",education:"PMP-সমন্বিত পাঠ্যক্রম; ক্যাপস্টোনে ১৯/২০ নম্বর।",projectNames:["দ্বীপজুড়ে বাস্তবায়ন কর্মসূচি"],projects:["৫টি দ্বীপে কার্যক্রম চালু সমন্বয় করেছি এবং ২০০-এর বেশি স্থানীয় ব্যবহারকারীকে প্রশিক্ষণ দিয়েছি।"]}
}
};

const ROLE_TITLES: Record<Exclude<UiLang,"en">, Record<string,string[]>> = {
  "pt": {
    "marketing": [
      "Especialista de Marketing",
      "Assistente de Marketing"
    ],
    "teacher": [
      "Professor do Ensino Básico",
      "Assistente de Professor"
    ],
    "developer": [
      "Programador Frontend",
      "Programador Web (Freelance)"
    ],
    "administrator": [
      "Assistente Administrativo",
      "Rececionista"
    ],
    "designer": [
      "Designer Gráfico",
      "Designer Júnior"
    ],
    "sales": [
      "Representante Comercial",
      "Assistente de Vendas"
    ],
    "nurse": [
      "Enfermeiro — Medicina/Cirurgia",
      "Enfermeiro — Urgência"
    ],
    "accountant": [
      "Contabilista",
      "Assistente de Contabilidade"
    ],
    "engineer": [
      "Engenheiro Civil — Diretor de Obra",
      "Engenheiro de Projeto"
    ],
    "customer-service": [
      "Assistente de Apoio ao Cliente",
      "Agente de Suporte"
    ],
    "student": [
      "Voluntário — Equipa de Eventos",
      "Líder de Projeto de Grupo — Marketing"
    ],
    "receptionist": [
      "Rececionista",
      "Rececionista de Clínica"
    ],
    "manager": [
      "Gestor de Operações",
      "Supervisor de Equipa"
    ],
    "driver": [
      "Motorista / Estafeta",
      "Motorista de Miniautocarro"
    ],
    "chef": [
      "Chefe de Partida",
      "Cozinheiro"
    ],
    "electrician": [
      "Eletricista",
      "Ajudante de Eletricista"
    ],
    "cashier": [
      "Operador de Caixa",
      "Assistente de Loja"
    ],
    "security-guard": [
      "Vigilante",
      "Segurança de Eventos"
    ],
    "hairdresser": [
      "Cabeleireiro",
      "Cabeleireiro Júnior"
    ],
    "project-manager": [
      "Gestor Sénior de Projetos",
      "Coordenador de Projetos"
    ]
  },
  "es": {
    "marketing": [
      "Especialista en Marketing",
      "Asistente de Marketing"
    ],
    "teacher": [
      "Maestro de Primaria",
      "Auxiliar Docente"
    ],
    "developer": [
      "Desarrollador Frontend",
      "Desarrollador Web (Autónomo)"
    ],
    "administrator": [
      "Asistente Administrativo",
      "Recepcionista"
    ],
    "designer": [
      "Diseñador Gráfico",
      "Diseñador Junior"
    ],
    "sales": [
      "Representante de Ventas",
      "Asistente de Ventas"
    ],
    "nurse": [
      "Enfermero — Médico/Quirúrgico",
      "Enfermero — Urgencias"
    ],
    "accountant": [
      "Contable",
      "Auxiliar Contable"
    ],
    "engineer": [
      "Ingeniero Civil — Jefe de Obra",
      "Ingeniero de Diseño"
    ],
    "customer-service": [
      "Representante de Atención al Cliente",
      "Agente de Soporte"
    ],
    "student": [
      "Voluntario — Equipo de Eventos",
      "Responsable de Proyecto — Marketing"
    ],
    "receptionist": [
      "Recepcionista",
      "Recepcionista de Clínica"
    ],
    "manager": [
      "Gerente de Operaciones",
      "Supervisor de Equipo"
    ],
    "driver": [
      "Conductor / Repartidor",
      "Conductor de Minibús"
    ],
    "chef": [
      "Jefe de Partida",
      "Cocinero"
    ],
    "electrician": [
      "Electricista",
      "Ayudante de Electricista"
    ],
    "cashier": [
      "Cajero",
      "Dependiente de Tienda"
    ],
    "security-guard": [
      "Guardia de Seguridad",
      "Seguridad de Eventos"
    ],
    "hairdresser": [
      "Peluquero",
      "Peluquero Junior"
    ],
    "project-manager": [
      "Director Sénior de Proyectos",
      "Coordinador de Proyectos"
    ]
  },
  "fr": {
    "marketing": [
      "Spécialiste marketing",
      "Assistant marketing"
    ],
    "teacher": [
      "Professeur des écoles",
      "Assistant d’enseignement"
    ],
    "developer": [
      "Développeur frontend",
      "Développeur web (indépendant)"
    ],
    "administrator": [
      "Assistant administratif",
      "Réceptionniste"
    ],
    "designer": [
      "Graphiste",
      "Graphiste junior"
    ],
    "sales": [
      "Commercial",
      "Assistant commercial"
    ],
    "nurse": [
      "Infirmier — médecine/chirurgie",
      "Infirmier — urgences"
    ],
    "accountant": [
      "Comptable",
      "Assistant comptable"
    ],
    "engineer": [
      "Ingénieur civil — conducteur de travaux",
      "Ingénieur d’études"
    ],
    "customer-service": [
      "Conseiller clientèle",
      "Agent d’assistance"
    ],
    "student": [
      "Bénévole — équipe événementielle",
      "Chef de projet étudiant — marketing"
    ],
    "receptionist": [
      "Réceptionniste",
      "Réceptionniste de clinique"
    ],
    "manager": [
      "Responsable des opérations",
      "Chef d’équipe"
    ],
    "driver": [
      "Chauffeur / livreur",
      "Chauffeur de minibus"
    ],
    "chef": [
      "Chef de partie",
      "Cuisinier"
    ],
    "electrician": [
      "Électricien",
      "Aide-électricien"
    ],
    "cashier": [
      "Caissier",
      "Employé de magasin"
    ],
    "security-guard": [
      "Agent de sécurité",
      "Agent de sécurité événementielle"
    ],
    "hairdresser": [
      "Coiffeur",
      "Coiffeur junior"
    ],
    "project-manager": [
      "Chef de projet senior",
      "Coordinateur de projet"
    ]
  },
  "bn": {
    "marketing": [
      "মার্কেটিং বিশেষজ্ঞ",
      "মার্কেটিং সহকারী"
    ],
    "teacher": [
      "প্রাথমিক শিক্ষক",
      "শিক্ষক সহকারী"
    ],
    "developer": [
      "ফ্রন্টএন্ড ডেভেলপার",
      "ওয়েব ডেভেলপার (ফ্রিল্যান্স)"
    ],
    "administrator": [
      "প্রশাসনিক সহকারী",
      "রিসেপশনিস্ট"
    ],
    "designer": [
      "গ্রাফিক ডিজাইনার",
      "জুনিয়র ডিজাইনার"
    ],
    "sales": [
      "বিক্রয় প্রতিনিধি",
      "বিক্রয় সহকারী"
    ],
    "nurse": [
      "নিবন্ধিত নার্স—মেডিকেল/সার্জিক্যাল",
      "নার্স—জরুরি বিভাগ"
    ],
    "accountant": [
      "হিসাবরক্ষক",
      "হিসাব সহকারী"
    ],
    "engineer": [
      "সিভিল ইঞ্জিনিয়ার—সাইট ম্যানেজার",
      "ডিজাইন ইঞ্জিনিয়ার"
    ],
    "customer-service": [
      "গ্রাহকসেবা প্রতিনিধি",
      "সাপোর্ট এজেন্ট"
    ],
    "student": [
      "স্বেচ্ছাসেবক—ইভেন্ট টিম",
      "দলীয় প্রকল্প নেতা—মার্কেটিং"
    ],
    "receptionist": [
      "রিসেপশনিস্ট",
      "ক্লিনিক রিসেপশনিস্ট"
    ],
    "manager": [
      "অপারেশন ম্যানেজার",
      "টিম সুপারভাইজার"
    ],
    "driver": [
      "চালক / কুরিয়ার",
      "মিনিবাস চালক"
    ],
    "chef": [
      "শেফ দ্য পার্টি",
      "রাঁধুনি"
    ],
    "electrician": [
      "ইলেকট্রিশিয়ান",
      "ইলেকট্রিশিয়ান সহকারী"
    ],
    "cashier": [
      "ক্যাশিয়ার",
      "দোকান সহকারী"
    ],
    "security-guard": [
      "নিরাপত্তাকর্মী",
      "ইভেন্ট নিরাপত্তাকর্মী"
    ],
    "hairdresser": [
      "হেয়ারড্রেসার",
      "জুনিয়র হেয়ারড্রেসার"
    ],
    "project-manager": [
      "সিনিয়র প্রকল্প ব্যবস্থাপক",
      "প্রকল্প সমন্বয়কারী"
    ]
  }
};

export function localizedExampleData(slug: string, lang: UiLang, base: CVData): CVData {
  if (lang === "en") return base;
  const t = EXAMPLE_TRANSLATIONS[lang]?.[slug];
  if (!t) return base;
  const selfEmployedLabels: Record<Exclude<UiLang,"en">, string> = { pt: "Trabalhador independente", es: "Por cuenta propia", fr: "Indépendant", bn: "স্বনিয়োজিত" };
  const experience = base.experience.map((item, i) => ({
    ...item,
    role: ROLE_TITLES[lang]?.[slug]?.[i] ?? item.role,
    company: slug === "developer" && i === 1 ? selfEmployedLabels[lang] : item.company,
    description: t.roles[i] ?? item.description,
  }));
  const education = base.education.map((item) => ({ ...item, degree: t.degree || item.degree, field: t.field || item.field, description: t.education || item.description }));
  const projects = base.projects.map((item, i) => ({ ...item, name: t.projectNames?.[i] ?? item.name, description: t.projects?.[i] ?? item.description }));
  // CVPreview reads its section headings and current-date label from this field.
  return { ...base, language: lang, title: t.job, summary: t.summary, skills: t.skills, languages: t.languages, experience, education, projects };
}

export function localizedExampleLabel(slug: string, lang: UiLang): string {
  if (lang === "en") return "";
  return EXAMPLE_TRANSLATIONS[lang]?.[slug]?.job ?? "";
}
