document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Menú móvil
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    // Carrusel Hero
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot-btn');
    const prevButtons = [document.getElementById('prev-slide'), document.getElementById('prev-slide-mobile')];
    const nextButtons = [document.getElementById('next-slide'), document.getElementById('next-slide-mobile')];
    const heroSection = document.getElementById('inicio');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoplayTimer;

    function goToSlide(index) {
        if (index >= totalSlides) currentSlide = 0;
        else if (index < 0) currentSlide = totalSlides - 1;
        else currentSlide = index;

        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentSlide);
        });

        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.remove('w-2.5', 'bg-white/30');
                dot.classList.add('w-9', 'bg-[#E60026]');
            } else {
                dot.classList.remove('w-9', 'bg-[#E60026]');
                dot.classList.add('w-2.5', 'bg-white/30');
            }
        });
    }

    function startAutoplay() {
        stopAutoplay();
        autoplayTimer = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 6500);
    }

    function stopAutoplay() {
        if (autoplayTimer) clearInterval(autoplayTimer);
    }

    nextButtons.forEach(btn => {
        if (btn) btn.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
            startAutoplay();
        });
    });

    prevButtons.forEach(btn => {
        if (btn) btn.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
            startAutoplay();
        });
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.getAttribute('data-index'), 10));
            startAutoplay();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
        if (e.key === 'ArrowRight') {
            goToSlide(currentSlide + 1);
            startAutoplay();
        } else if (e.key === 'ArrowLeft') {
            goToSlide(currentSlide - 1);
            startAutoplay();
        }
    });

    heroSection.addEventListener('mouseenter', stopAutoplay);
    heroSection.addEventListener('mouseleave', startAutoplay);

    let touchStartX = 0;
    heroSection.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroSection.addEventListener('touchend', e => {
        const touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 45) {
            goToSlide(currentSlide + 1);
            startAutoplay();
        } else if (touchEndX - touchStartX > 45) {
            goToSlide(currentSlide - 1);
            startAutoplay();
        }
    }, { passive: true });

    goToSlide(0);
    startAutoplay();

    // Pestañas del Protocolo de 7 Días
    const stepsData = [
        {
            badge: 'Fase 01 • Personalización',
            badgeColor: 'bg-[#0055FF]/15 text-[#0055FF]',
            title: '1. Diagnóstico y creación de tu tienda en línea',
            desc: 'Configuramos tu plataforma de ventas digital con tu catálogo de productos, precios y métodos de contacto, lista para reemplazar el desorden de vender únicamente por mensajes directos.',
            highlight: 'Plataforma funcional a la medida de tu emprendimiento',
            icon: 'fa-wand-magic-sparkles',
            borderColor: 'border-[#0055FF]',
            iconColor: 'text-[#0055FF]'
        },
        {
            badge: 'Fase 02 • Conexión Operativa',
            badgeColor: 'bg-[#E60026]/15 text-[#E60026]',
            title: '2. Activación y enlace con logística local en Mérida',
            desc: 'Conectamos tu tienda en línea con nuestro flujo de gestión de pedidos y empaque. Cada venta queda registrada para preparar el paquete sin retrasos ni confusiones.',
            highlight: 'Centralización total de tus ventas y envíos',
            icon: 'fa-link',
            borderColor: 'border-[#E60026]',
            iconColor: 'text-[#E60026]'
        },
        {
            badge: 'Fase 03 • Autonomía Total',
            badgeColor: 'bg-[#0055FF]/15 text-[#0055FF]',
            title: '3. Capacitación paso a paso durante los primeros 7 días',
            desc: 'Entrenamos al 100% de nuestros emprendedores afiliados durante la primera semana para que puedan actualizar su catálogo, procesar órdenes y administrar su inventario con total confianza.',
            highlight: 'Sin miedo a la tecnología: control total en 7 días',
            icon: 'fa-chalkboard-user',
            borderColor: 'border-[#0055FF]',
            iconColor: 'text-[#0055FF]'
        },
        {
            badge: 'Fase 04 • Crecimiento Continuo',
            badgeColor: 'bg-[#E60026]/15 text-[#E60026]',
            title: '4. Empaque y entregas puntuales a domicilio',
            desc: 'Mientras tú te enfocas en producir y hacer crecer tu marca, nosotros coordinamos el empaque y reparto local en Mérida con un 95% de cumplimiento puntual.',
            highlight: 'Recupera horas valiosas cada semana',
            icon: 'fa-truck-fast',
            borderColor: 'border-[#E60026]',
            iconColor: 'text-[#E60026]'
        }
    ];

    const stepTabs = document.querySelectorAll('.step-tab');
    const stepBadge = document.getElementById('step-badge');
    const stepTitle = document.getElementById('step-title');
    const stepDesc = document.getElementById('step-desc');
    const stepHighlight = document.getElementById('step-highlight').querySelector('span');
    const stepIconBox = document.getElementById('step-icon-box');
    const stepIcon = document.getElementById('step-icon');

    stepTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const idx = parseInt(tab.getAttribute('data-step'), 10);
            const data = stepsData[idx];

            stepTabs.forEach(t => {
                t.classList.remove('bg-[#0055FF]', 'text-white', 'border-[#0055FF]');
                t.classList.add('bg-white', 'text-[#050505]', 'border-[#050505]/15');
            });

            tab.classList.remove('bg-white', 'text-[#050505]', 'border-[#050505]/15');
            tab.classList.add('bg-[#0055FF]', 'text-white', 'border-[#0055FF]');

            stepBadge.className = `inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase ${data.badgeColor}`;
            stepBadge.textContent = data.badge;
            stepTitle.textContent = data.title;
            stepDesc.textContent = data.desc;
            stepHighlight.textContent = data.highlight;
            stepIconBox.className = `w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-[#050505] border-4 ${data.borderColor} flex items-center justify-center text-4xl sm:text-5xl ${data.iconColor}`;
            stepIcon.className = `fa-solid ${data.icon}`;
        });
    });

    // Panel de Administración
    const adminSection = document.getElementById('admin');
    const navAdminLink = document.getElementById('nav-admin-link');
    const mobileAdminLink = document.getElementById('mobile-admin-link');

    const adminState = {
        leads: [
            {
                id: 1,
                name: 'Cia Rodríguez • Taller Creativo',
                phone: '999 412 8890',
                service: 'Tienda en línea + Entregas locales',
                msg: 'Vendo artículos personalizados por Instagram y necesito delegar empaque y reparto en Mérida.',
                status: 'En diagnóstico',
                date: 'Hoy, 10:30 AM'
            },
            {
                id: 2,
                name: 'Bazar Montejo Artesanías',
                phone: '999 305 7714',
                service: 'Desarrollo de tienda en línea',
                msg: 'Busco catálogo digital organizado para mis clientes locales.',
                status: 'Nuevo',
                date: 'Ayer, 5:15 PM'
            }
        ],
        deliveries: [
            { id: 'ENV-1048', brand: 'Taller Creativo Cia', client: 'Mariana López', zone: 'Zona Norte (Altabrisa / Cholul)', courier: 'Ruta Norte 1', status: 'En ruta' },
            { id: 'ENV-1047', brand: 'Café & Miel Yucatán', client: 'Carlos Pech', zone: 'Centro / Paseo de Montejo', courier: 'Ruta Centro', status: 'Entregado' },
            { id: 'ENV-1046', brand: 'Accesorios Kukulcán', client: 'Sofía Góngora', zone: 'Zona Poniente (Caucel / Fco. Montejo)', courier: 'Ruta Poniente', status: 'Entregado' },
            { id: 'ENV-1045', brand: 'Taller Creativo Cia', client: 'Jorge Canto', zone: 'Zona Norte (Altabrisa / Cholul)', courier: 'Ruta Norte 1', status: 'Entregado' }
        ],
        stores: [
            { id: 101, name: 'Taller Creativo Cia', owner: 'Cia Rodríguez', day: 7 },
            { id: 102, name: 'Café & Miel Yucatán', owner: 'Luis Tun', day: 7 },
            { id: 103, name: 'Accesorios Kukulcán', owner: 'Valeria May', day: 5 },
            { id: 104, name: 'Velas del Mayab', owner: 'Andrea Solís', day: 3 }
        ]
    };

    function isAdminUrlPresent() {
        const hash = (window.location.hash || '').toLowerCase();
        const pathname = (window.location.pathname || '').toLowerCase();
        const search = (window.location.search || '').toLowerCase();
        return (
            hash === '#admin' ||
            hash.startsWith('#admin/') ||
            hash.startsWith('#admin?') ||
            pathname.endsWith('/admin') ||
            pathname.endsWith('/admin/') ||
            search.includes('admin')
        );
    }

    let toastTimeout;
    function showAdminToast(message) {
        const toast = document.getElementById('admin-toast');
        const toastMsg = document.getElementById('admin-toast-msg');
        if (!toast || !toastMsg) return;
        toastMsg.textContent = message;
        toast.classList.remove('hidden');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.add('hidden');
        }, 3800);
    }

    function renderAdminPanel() {
        const totalStores = adminState.stores.length;
        document.getElementById('admin-kpi-stores').textContent = totalStores;
        document.getElementById('admin-kpi-stores-bar').style.width = `${Math.min(100, Math.round((totalStores / 15) * 100))}%`;

        const deliveredCount = adminState.deliveries.filter(d => d.status === 'Entregado').length;
        const delayedCount = adminState.deliveries.filter(d => d.status === 'Retraso').length;
        const evaluated = deliveredCount + delayedCount;
        const punctualPct = evaluated > 0 ? Math.round((deliveredCount / evaluated) * 100) : 100;
        document.getElementById('admin-kpi-punctual').textContent = `${punctualPct}%`;
        document.getElementById('admin-kpi-deliveries-sub').textContent = `${adminState.deliveries.length} envíos registrados (${deliveredCount} entregados)`;

        const trainedCount = adminState.stores.filter(s => s.day >= 7).length;
        const trainedPct = totalStores > 0 ? Math.round((trainedCount / totalStores) * 100) : 100;
        document.getElementById('admin-kpi-training').textContent = `${trainedPct}%`;
        document.getElementById('admin-kpi-training-sub').textContent = `${trainedCount} de ${totalStores} con 7 días completados`;

        document.getElementById('admin-kpi-leads').textContent = adminState.leads.length;

        const filterVal = document.getElementById('admin-lead-filter').value;
        const leadsGrid = document.getElementById('admin-leads-grid');
        const filteredLeads = filterVal === 'ALL'
            ? adminState.leads
            : adminState.leads.filter(l => l.status === filterVal);

        if (filteredLeads.length === 0) {
            leadsGrid.innerHTML = `<p class="text-sm text-[#050505]/60 col-span-2 py-6 text-center">No hay prospectos en esta categoría.</p>`;
        } else {
            leadsGrid.innerHTML = filteredLeads.map(lead => {
                const digits = (lead.phone || '').replace(/\D/g, '');
                const waUrl = digits
                    ? `https://wa.me/52${digits}?text=${encodeURIComponent(`Hola ${lead.name}, te saludamos de Localink Mérida respecto a tu solicitud de ${lead.service}.`)}`
                    : '#contacto';

                const badgeClass = lead.status === 'Tienda activa'
                    ? 'bg-[#0055FF] text-white'
                    : lead.status === 'En diagnóstico'
                        ? 'bg-[#050505] text-white'
                        : 'bg-[#E60026] text-white';

                return `
                    <div class="p-5 rounded-2xl border-2 border-[#050505] bg-white flex flex-col justify-between gap-4">
                        <div class="space-y-2">
                            <div class="flex items-center justify-between gap-2">
                                <span class="px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase ${badgeClass}">${lead.status}</span>
                                <span class="text-xs font-semibold text-[#050505]/55">${lead.date}</span>
                            </div>
                            <h4 class="text-lg font-black text-[#050505]">${lead.name}</h4>
                            <p class="text-xs font-bold text-[#0055FF]">${lead.service}</p>
                            <p class="text-xs text-[#050505]/80 leading-relaxed">${lead.msg || 'Sin detalles adicionales.'}</p>
                        </div>
                        <div class="pt-3 border-t border-[#050505]/10 flex flex-wrap items-center justify-between gap-2">
                            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0055FF] hover:bg-[#050505] text-white text-xs font-bold transition-colors">
                                <i class="fa-brands fa-whatsapp"></i> ${lead.phone}
                            </a>
                            <button type="button" data-cycle-lead="${lead.id}" class="px-3.5 py-2 rounded-xl border-2 border-[#050505] hover:bg-[#050505] hover:text-white text-xs font-extrabold transition-colors">
                                Siguiente etapa ↻
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        const delList = document.getElementById('admin-deliveries-list');
        delList.innerHTML = adminState.deliveries.map(del => {
            const statusBadge = del.status === 'Entregado'
                ? 'bg-[#0055FF] text-white'
                : del.status === 'Retraso'
                    ? 'bg-[#E60026] text-white'
                    : 'bg-[#050505] text-white';

            return `
                <div class="p-4 rounded-2xl border-2 border-[#050505]/15 hover:border-[#050505] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
                    <div class="space-y-0.5">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-black text-[#0055FF]">${del.id}</span>
                            <span class="text-sm font-black text-[#050505]">${del.brand}</span>
                        </div>
                        <p class="text-xs text-[#050505]/75">
                            Cliente: <strong class="text-[#050505]">${del.client}</strong> • ${del.zone} • <span class="font-semibold">${del.courier}</span>
                        </p>
                    </div>
                    <div class="flex items-center gap-2.5">
                        <span class="px-3 py-1 rounded-full text-xs font-extrabold ${statusBadge}">${del.status}</span>
                        <button type="button" data-cycle-delivery="${del.id}" class="px-3 py-1.5 rounded-xl border-2 border-[#050505] hover:bg-[#050505] hover:text-white text-xs font-extrabold transition-colors">
                            Cambiar estado ↻
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        const storesGrid = document.getElementById('admin-stores-grid');
        storesGrid.innerHTML = adminState.stores.map(st => {
            const pct = Math.round((st.day / 7) * 100);
            const isComplete = st.day >= 7;
            return `
                <div class="p-5 rounded-2xl border-2 border-[#050505] bg-white space-y-3">
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <h4 class="text-base font-black text-[#050505]">${st.name}</h4>
                            <p class="text-xs font-semibold text-[#050505]/70">Emprendedor(a): ${st.owner}</p>
                        </div>
                        <span class="px-3 py-1 rounded-full text-xs font-extrabold ${isComplete ? 'bg-[#0055FF] text-white' : 'bg-[#E60026] text-white'}">
                            ${isComplete ? 'Autogestión 100%' : `Día ${st.day} de 7`}
                        </span>
                    </div>
                    <div class="w-full h-2.5 rounded-full bg-[#050505]/10 overflow-hidden">
                        <div class="h-full ${isComplete ? 'bg-[#0055FF]' : 'bg-[#E60026]'} rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                    </div>
                    <div class="flex justify-end">
                        <button type="button" data-advance-store="${st.id}" class="px-3.5 py-1.5 rounded-xl bg-[#050505] hover:bg-[#0055FF] text-white text-xs font-extrabold transition-colors">
                            ${isComplete ? 'Reiniciar inducción' : 'Avanzar +1 día'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function syncAdminVisibility(shouldScroll) {
        const unlocked = isAdminUrlPresent();
        if (unlocked) {
            adminSection.classList.remove('hidden');
            navAdminLink.classList.remove('hidden');
            navAdminLink.classList.add('inline-flex');
            mobileAdminLink.classList.remove('hidden');
            mobileAdminLink.classList.add('block');
            renderAdminPanel();
            if (shouldScroll) {
                setTimeout(() => {
                    adminSection.scrollIntoView({ behavior: 'smooth' });
                }, 120);
            }
        } else {
            adminSection.classList.add('hidden');
            navAdminLink.classList.add('hidden');
            navAdminLink.classList.remove('inline-flex');
            mobileAdminLink.classList.add('hidden');
            mobileAdminLink.classList.remove('block');
        }
    }

    syncAdminVisibility(true);
    window.addEventListener('hashchange', () => syncAdminVisibility(true));

    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetView = btn.getAttribute('data-admin-view');
            document.querySelectorAll('.admin-tab-btn').forEach(b => {
                const active = b === btn;
                b.classList.toggle('bg-[#0055FF]', active);
                b.classList.toggle('text-white', active);
                b.classList.toggle('border-[#0055FF]', active);
                b.classList.toggle('bg-white', !active);
                b.classList.toggle('text-[#050505]', !active);
                b.classList.toggle('border-[#050505]/20', !active);
            });
            document.querySelectorAll('.admin-module').forEach(mod => {
                mod.classList.toggle('hidden', mod.id !== `admin-view-${targetView}`);
            });
        });
    });

    document.getElementById('admin-lead-filter').addEventListener('change', renderAdminPanel);

    adminSection.addEventListener('click', (e) => {
        const leadBtn = e.target.closest('[data-cycle-lead]');
        if (leadBtn) {
            const id = Number(leadBtn.getAttribute('data-cycle-lead'));
            const states = ['Nuevo', 'En diagnóstico', 'Tienda activa'];
            adminState.leads = adminState.leads.map(l => {
                if (l.id === id) {
                    const next = states[(states.indexOf(l.status) + 1) % states.length];
                    return { ...l, status: next };
                }
                return l;
            });
            renderAdminPanel();
            showAdminToast('Estado del prospecto actualizado.');
            return;
        }

        const delBtn = e.target.closest('[data-cycle-delivery]');
        if (delBtn) {
            const id = delBtn.getAttribute('data-cycle-delivery');
            const states = ['En ruta', 'Entregado', 'Retraso'];
            adminState.deliveries = adminState.deliveries.map(d => {
                if (d.id === id) {
                    const next = states[(states.indexOf(d.status) + 1) % states.length];
                    return { ...d, status: next };
                }
                return d;
            });
            renderAdminPanel();
            showAdminToast(`Estado de entrega ${id} actualizado.`);
            return;
        }

        const storeBtn = e.target.closest('[data-advance-store]');
        if (storeBtn) {
            const id = Number(storeBtn.getAttribute('data-advance-store'));
            adminState.stores = adminState.stores.map(s => {
                if (s.id === id) {
                    return { ...s, day: s.day >= 7 ? 1 : s.day + 1 };
                }
                return s;
            });
            renderAdminPanel();
            showAdminToast('Progreso de capacitación de 7 días actualizado.');
        }
    });

    document.getElementById('admin-delivery-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const brand = document.getElementById('admin-del-brand').value.trim();
        const client = document.getElementById('admin-del-client').value.trim();
        const zone = document.getElementById('admin-del-zone').value;
        const courier = document.getElementById('admin-del-courier').value.trim() || 'Ruta Mérida';
        const newCode = `ENV-${1049 + adminState.deliveries.length}`;

        adminState.deliveries.unshift({
            id: newCode,
            brand,
            client,
            zone,
            courier,
            status: 'En ruta'
        });
        e.target.reset();
        renderAdminPanel();
        showAdminToast(`Envío ${newCode} registrado en ruta local.`);
    });

    document.getElementById('admin-store-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('admin-store-name').value.trim();
        const owner = document.getElementById('admin-store-owner').value.trim();
        const day = Number(document.getElementById('admin-store-day').value);

        adminState.stores.unshift({
            id: Date.now(),
            name,
            owner,
            day
        });
        e.target.reset();
        renderAdminPanel();
        showAdminToast(`Tienda "${name}" agregada a la cartera.`);
    });

    document.getElementById('copy-admin-url-btn').addEventListener('click', () => {
        const adminUrl = `${window.location.origin}${window.location.pathname}#admin`;
        const tempInput = document.createElement('input');
        tempInput.value = adminUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showAdminToast('Enlace con #admin copiado al portapapeles.');
    });

    document.getElementById('exit-admin-btn').addEventListener('click', () => {
        window.history.replaceState({}, document.title, window.location.pathname);
        syncAdminVisibility(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Formulario de Diagnóstico
    const diagnosticForm = document.getElementById('diagnostic-form');
    const formFeedback = document.getElementById('form-feedback');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackText = document.getElementById('feedback-text');

    diagnosticForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('client-name').value.trim();
        const phone = document.getElementById('client-phone').value.trim();
        const service = document.getElementById('client-service').value;
        const msg = document.getElementById('client-msg').value.trim();

        adminState.leads.unshift({
            id: Date.now(),
            name,
            phone,
            service,
            msg,
            status: 'Nuevo',
            date: 'Recién enviado'
        });
        if (isAdminUrlPresent()) renderAdminPanel();

        feedbackTitle.textContent = `¡Gracias, ${name}! Solicitud registrada.`;
        feedbackText.textContent = `Nuestro equipo (Pedro o Dayana) te contactará al ${phone} para agendar tu diagnóstico gratuito en Mérida.`;
        
        formFeedback.classList.remove('hidden');
        diagnosticForm.reset();
    });
});