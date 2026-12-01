// Page de test GTM / GA4 — scénario A5 du TP2 + changement de langue FR / AR / EN.
// Les noms de produits et d'événements restent en français pour que les données soient comparables,
// quelle que soit la langue choisie.
// Changer de langue recharge la page avec ?lang=xx : page_language est alors poussé à nouveau
// dans le dataLayer, avant le snippet GTM, et reste cohérent avec le page_view.

(function () {
    // ---------- Traductions ----------
    var T = {
        fr: {
            nav_collections: "Collections", nav_savoir: "Savoir-faire", nav_contact: "Contact", nav_cta: "Nous contacter",
            hero_eyebrow: "Créations artisanales du Maroc",
            hero_title: "Le savoir-faire MAROCAIN, ", hero_em: "à portée de main.",
            hero_text: "Découvrez une sélection de pièces inspirées des ateliers de Fès, Marrakech, Safi et Essaouira : poterie, zellige et maroquinerie.",
            hero_btn_collection: "Découvrir la collection", hero_btn_quote: "Demander un devis",
            trust_1: "✓ Fabrication artisanale", trust_2: "✓ Pièces sélectionnées", trust_3: "✓ Livraison au Maroc",
            caption_strong: "Fait main", caption_span: "Une histoire dans chaque pièce",
            collections_eyebrow: "Nos collections", collections_title: "Des objets qui racontent une région",
            collections_text: "Une sélection pédagogique pensée pour simuler une véritable boutique en ligne.",
            cat_pottery_tag: "Safi · Fès", cat_pottery_title: "Poterie", cat_pottery_text: "Pièces décoratives et utilitaires aux finitions traditionnelles.",
            cat_zellige_tag: "Fès · Meknès", cat_zellige_title: "Zellige", cat_zellige_text: "Motifs géométriques inspirés des décors architecturaux marocains.",
            cat_leather_tag: "Marrakech · Fès", cat_leather_title: "Maroquinerie", cat_leather_text: "Sacs et accessoires en cuir aux lignes sobres et intemporelles.",
            explore: "Explorer →",
            products_eyebrow: "Sélection", products_title: "Quelques pièces de notre atelier",
            p_tajine_tag: "Poterie", p_tajine_name: "Tajine de Safi", p_tajine_desc: "Tajine en terre cuite émaillée, fabriqué à la main.", p_tajine_price: "420 MAD",
            p_table_tag: "Zellige", p_table_name: "Table en zellige", p_table_desc: "Petite table aux motifs géométriques, pour le repas ou la décoration.", p_table_price: "690 MAD",
            p_bag_tag: "Maroquinerie", p_bag_name: "Sac Marrakech", p_bag_desc: "Sac en cuir au style contemporain et aux détails artisanaux.", p_bag_price: "890 MAD",
            btn_view: "Voir", btn_add_cart: "Ajouter au panier", btn_selected: "Sélectionné ✓", btn_added: "Ajouté ✓",
            cart_added: "Tajine de Safi ajouté au panier ✓", btn_checkout: "Commander",
            checkout_title: "Votre commande", checkout_line: "Tajine de Safi × 1 — 420 MAD", pay_label: "Mode de paiement",
            pay_card: "Carte bancaire", pay_cod: "Paiement à la livraison", btn_confirm: "Confirmer la commande",
            order_done: "Commande de démonstration enregistrée. Aucun paiement réel.",
            catalog_eyebrow: "Catalogue complet", catalog_title: "Parcourez notre sélection en PDF",
            catalog_text: "Un document de démonstration pour tester le suivi des téléchargements.", catalog_btn: "Télécharger le catalogue PDF ↓",
            story_eyebrow: "Notre démarche", story_title: "Plus qu'un objet, une histoire.",
            story_text: "Artisanat Maroc est un site fictif conçu pour un TP d'analyse des données web. Il reproduit les interactions essentielles d'un site marchand afin de permettre aux étudiants de configurer et tester GTM et GA4.",
            step1_t: "Choisir", step1_s: "des matières authentiques", step2_t: "Créer", step2_s: "avec le geste de l'artisan", step3_t: "Transmettre", step3_s: "un patrimoine vivant",
            contact_eyebrow: "Une question ?", contact_title: "Parlons de votre projet.",
            contact_text: "Utilisez ce formulaire pour tester le déclencheur GTM de soumission de formulaire.",
            contact_note: "Réponse pédagogique simulée · aucun message réel n'est envoyé.",
            label_name: "Nom", ph_name: "Votre nom", label_email: "Email", label_subject: "Objet",
            opt1: "Demande de devis", opt2: "Information produit", opt3: "Autre demande",
            label_message: "Message", ph_message: "Votre message...", btn_send: "Envoyer ma demande",
            form_ok: "Merci ! Votre demande a bien été enregistrée pour la démonstration.",
            final_eyebrow: "Artisanat Maroc", final_title: "Préserver le geste. Valoriser la création.",
            footer_text: "Site fictif réalisé pour un TP d'analyse des données web.", footer_nav: "Navigation",
            footer_gtm_h: "Test GTM", footer_gtm_text: "Événements de test : view_item, add_to_cart, begin_checkout, add_payment_info, purchase.",
            footer_copy: "© 2026 Artisanat Maroc — Projet pédagogique."
        },
        ar: {
            nav_collections: "المجموعات", nav_savoir: "الحرفية", nav_contact: "تواصل معنا", nav_cta: "اتصل بنا",
            hero_eyebrow: "إبداعات حرفية من المغرب",
            hero_title: "الحرفة المغربية ", hero_em: "في متناول يدك.",
            hero_text: "اكتشف مجموعة من القطع المستوحاة من ورشات فاس ومراكش وآسفي والصويرة: الفخار والزليج والجلد.",
            hero_btn_collection: "اكتشف المجموعة", hero_btn_quote: "اطلب عرض سعر",
            trust_1: "✓ صناعة يدوية", trust_2: "✓ قطع مختارة", trust_3: "✓ توصيل داخل المغرب",
            caption_strong: "صنع يدوي", caption_span: "قصة في كل قطعة",
            collections_eyebrow: "مجموعاتنا", collections_title: "قطع تحكي حكاية منطقة",
            collections_text: "مجموعة تعليمية صُممت لمحاكاة متجر إلكتروني حقيقي.",
            cat_pottery_tag: "آسفي · فاس", cat_pottery_title: "الفخار", cat_pottery_text: "قطع زخرفية ونفعية بتشطيبات تقليدية.",
            cat_zellige_tag: "فاس · مكناس", cat_zellige_title: "الزليج", cat_zellige_text: "تصاميم هندسية مستوحاة من الزخارف المعمارية المغربية.",
            cat_leather_tag: "مراكش · فاس", cat_leather_title: "الجلد", cat_leather_text: "حقائب وإكسسوارات جلدية بخطوط بسيطة وخالدة.",
            explore: "استكشف ←",
            products_eyebrow: "اختيارات", products_title: "قطع من ورشتنا",
            p_tajine_tag: "فخار", p_tajine_name: "طاجين آسفي", p_tajine_desc: "طاجين من الطين المزجج، مصنوع يدويا.", p_tajine_price: "420 درهم",
            p_table_tag: "زليج", p_table_name: "طاولة زليج", p_table_desc: "طاولة صغيرة بتصميم هندسي للمائدة والديكور.", p_table_price: "690 درهم",
            p_bag_tag: "جلد", p_bag_name: "حقيبة مراكش", p_bag_desc: "حقيبة جلدية بطابع عصري وتفاصيل حرفية.", p_bag_price: "890 درهم",
            btn_view: "عرض", btn_add_cart: "أضف إلى السلة", btn_selected: "تم الاختيار ✓", btn_added: "أُضيف ✓",
            cart_added: "تمت إضافة طاجين آسفي إلى السلة ✓", btn_checkout: "الدفع",
            checkout_title: "طلبك", checkout_line: "طاجين آسفي × 1 — 420 درهم", pay_label: "طريقة الدفع",
            pay_card: "بطاقة بنكية", pay_cod: "الدفع عند التسليم", btn_confirm: "تأكيد الطلب",
            order_done: "تم تسجيل الطلب التجريبي. لا يتم أي دفع فعلي.",
            catalog_eyebrow: "الكتالوج الكامل", catalog_title: "تصفح مجموعتنا بصيغة PDF",
            catalog_text: "وثيقة تجريبية لاختبار تتبع التحميلات.", catalog_btn: "تحميل الكتالوج PDF ↓",
            story_eyebrow: "منهجنا", story_title: "أكثر من مجرد قطعة، إنها قصة.",
            story_text: "Artisanat Maroc موقع وهمي صُمم لتمرين تحليل البيانات الرقمية. يعيد إنتاج التفاعلات الأساسية لموقع تجاري ليتمكن الطلاب من إعداد GTM وGA4 واختبارهما.",
            step1_t: "اختيار", step1_s: "مواد أصيلة", step2_t: "إبداع", step2_s: "بيد الحرفي", step3_t: "نقل", step3_s: "تراث حي",
            contact_eyebrow: "سؤال؟", contact_title: "لنتحدث عن مشروعك.",
            contact_text: "استخدم هذا النموذج لاختبار مشغّل إرسال النموذج في GTM.",
            contact_note: "رد تجريبي محاكى · لا يتم إرسال أي رسالة حقيقية.",
            label_name: "الاسم", ph_name: "اسمك", label_email: "البريد الإلكتروني", label_subject: "الموضوع",
            opt1: "طلب عرض سعر", opt2: "معلومات عن منتج", opt3: "طلب آخر",
            label_message: "الرسالة", ph_message: "رسالتك...", btn_send: "أرسل طلبي",
            form_ok: "شكرا! تم تسجيل طلبك للعرض التجريبي.",
            final_eyebrow: "Artisanat Maroc", final_title: "حافظ على الإبداع، وثمّن الحرفة.",
            footer_text: "موقع وهمي أُنجز لتمرين تحليل البيانات الرقمية.", footer_nav: "التصفح",
            footer_gtm_h: "اختبار GTM", footer_gtm_text: "أحداث الاختبار: view_item, add_to_cart, begin_checkout, add_payment_info, purchase.",
            footer_copy: "© 2026 Artisanat Maroc — مشروع تعليمي."
        },
        en: {
            nav_collections: "Collections", nav_savoir: "Craftsmanship", nav_contact: "Contact", nav_cta: "Contact us",
            hero_eyebrow: "Handmade creations from Morocco",
            hero_title: "Moroccan craftsmanship, ", hero_em: "within reach.",
            hero_text: "Discover a selection of pieces inspired by the workshops of Fez, Marrakech, Safi and Essaouira: pottery, zellige and leather goods.",
            hero_btn_collection: "Discover the collection", hero_btn_quote: "Request a quote",
            trust_1: "✓ Handmade", trust_2: "✓ Selected pieces", trust_3: "✓ Delivery across Morocco",
            caption_strong: "Handmade", caption_span: "A story in every piece",
            collections_eyebrow: "Our collections", collections_title: "Objects that tell the story of a region",
            collections_text: "An educational selection designed to simulate a real online shop.",
            cat_pottery_tag: "Safi · Fez", cat_pottery_title: "Pottery", cat_pottery_text: "Decorative and functional pieces with traditional finishes.",
            cat_zellige_tag: "Fez · Meknès", cat_zellige_title: "Zellige", cat_zellige_text: "Geometric motifs inspired by Moroccan architectural decoration.",
            cat_leather_tag: "Marrakech · Fez", cat_leather_title: "Leather goods", cat_leather_text: "Leather bags and accessories with simple, timeless lines.",
            explore: "Explore →",
            products_eyebrow: "Selection", products_title: "Pieces from our workshop",
            p_tajine_tag: "Pottery", p_tajine_name: "Safi tajine", p_tajine_desc: "Glazed terracotta tajine, handmade.", p_tajine_price: "420 MAD",
            p_table_tag: "Zellige", p_table_name: "Zellige table", p_table_desc: "Small table with a geometric design, for dining or decoration.", p_table_price: "690 MAD",
            p_bag_tag: "Leather", p_bag_name: "Marrakech bag", p_bag_desc: "Leather bag with a contemporary style and handcrafted details.", p_bag_price: "890 MAD",
            btn_view: "View", btn_add_cart: "Add to cart", btn_selected: "Selected ✓", btn_added: "Added ✓",
            cart_added: "Safi tajine added to cart ✓", btn_checkout: "Checkout",
            checkout_title: "Your order", checkout_line: "Safi tajine × 1 — 420 MAD", pay_label: "Payment method",
            pay_card: "Credit card", pay_cod: "Cash on delivery", btn_confirm: "Confirm order",
            order_done: "Demo order recorded. No real payment is made.",
            catalog_eyebrow: "Full catalogue", catalog_title: "Browse our selection as a PDF",
            catalog_text: "A demo document to test download tracking.", catalog_btn: "Download the PDF catalogue ↓",
            story_eyebrow: "Our approach", story_title: "More than an object, a story.",
            story_text: "Artisanat Maroc is a fictional site built for a web data analysis exercise. It reproduces the key interactions of an online shop so students can set up and test GTM and GA4.",
            step1_t: "Choose", step1_s: "authentic materials", step2_t: "Create", step2_s: "with the artisan's hand", step3_t: "Pass on", step3_s: "a living heritage",
            contact_eyebrow: "A question?", contact_title: "Let's talk about your project.",
            contact_text: "Use this form to test the GTM form-submission trigger.",
            contact_note: "Simulated demo reply · no real message is sent.",
            label_name: "Name", ph_name: "Your name", label_email: "Email", label_subject: "Subject",
            opt1: "Quote request", opt2: "Product information", opt3: "Other request",
            label_message: "Message", ph_message: "Your message...", btn_send: "Send my request",
            form_ok: "Thank you! Your request has been recorded for the demo.",
            final_eyebrow: "Artisanat Maroc", final_title: "Preserve the gesture. Celebrate creation.",
            footer_text: "Fictional site built for a web data analysis exercise.", footer_nav: "Navigation",
            footer_gtm_h: "GTM test", footer_gtm_text: "Test events: view_item, add_to_cart, begin_checkout, add_payment_info, purchase.",
            footer_copy: "© 2026 Artisanat Maroc — Educational project."
        }
    };

    // ---------- Langue ----------
    var LANG = (function () {
        var l = null;
        try { l = new URLSearchParams(window.location.search).get("lang"); } catch (e) { }
        return ["fr", "ar", "en"].indexOf(l) === -1 ? "fr" : l;
    })();

    function tr(key) {
        return (T[LANG][key] !== undefined) ? T[LANG][key] : T.fr[key];
    }

    function applyTranslations() {
        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            el.textContent = tr(el.getAttribute("data-i18n"));
        });
        document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
            el.setAttribute("placeholder", tr(el.getAttribute("data-i18n-ph")));
        });
        document.querySelectorAll(".lang-switch a").forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("data-lang") === LANG);
        });
    }

    // ---------- dataLayer : événements du scénario A5 ----------
    window.dataLayer = window.dataLayer || [];

    function itemFrom(el) {
        return {
            item_id: el.getAttribute("data-id"),
            item_name: el.getAttribute("data-name"),
            item_category: el.getAttribute("data-category"),
            price: Number(el.getAttribute("data-price")),
            quantity: 1
        };
    }

    var cartValue = 0;
    var selectedPayment = null;
    var currentItem = null;

    function flash(btn, text, cls) {
        var original = btn.getAttribute("data-i18n") ? tr(btn.getAttribute("data-i18n")) : btn.textContent;
        btn.textContent = text;
        btn.classList.add(cls);
        setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove(cls);
        }, 1400);
    }

    function init() {
        applyTranslations();

        // Étape 2 : « Voir » -> view_item
        document.querySelectorAll('[data-action="view"]').forEach(function (btn) {
            btn.addEventListener("click", function () {
                var item = itemFrom(btn);
                window.dataLayer.push({
                    event: "view_item",
                    ecommerce: { currency: "MAD", value: item.price, items: [item] }
                });
                flash(btn, tr("btn_selected"), "is-done");
            });
        });

        // Étape 3 : « Ajouter au panier » -> add_to_cart
        var addBtn = document.getElementById("btn-add-cart");
        addBtn.addEventListener("click", function () {
            var item = itemFrom(addBtn);
            currentItem = item;
            cartValue = item.price;
            window.dataLayer.push({
                event: "add_to_cart",
                ecommerce: { currency: "MAD", value: item.price, items: [item] }
            });
            document.getElementById("cart-status").textContent = tr("cart_added");
            document.getElementById("cart-bar").hidden = false;
            flash(addBtn, tr("btn_added"), "is-done");
        });

        // Étape 4 : « Commander » -> begin_checkout
        document.getElementById("btn-checkout").addEventListener("click", function () {
            window.dataLayer.push({
                event: "begin_checkout",
                ecommerce: { currency: "MAD", value: cartValue, items: currentItem ? [currentItem] : [] }
            });
            document.getElementById("checkout").hidden = false;
            document.getElementById("checkout").scrollIntoView({ behavior: "smooth", block: "start" });
        });

        // Étape 5 : choix du mode de paiement -> add_payment_info
        document.querySelectorAll("[data-payment]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                selectedPayment = btn.getAttribute("data-payment");
                document.querySelectorAll("[data-payment]").forEach(function (b) {
                    b.setAttribute("aria-pressed", b === btn ? "true" : "false");
                });
                window.dataLayer.push({
                    event: "add_payment_info",
                    payment_type: selectedPayment,
                    ecommerce: { currency: "MAD", value: cartValue, payment_type: selectedPayment, items: currentItem ? [currentItem] : [] }
                });
                document.getElementById("btn-confirm").disabled = false;
            });
        });

        // Étape 6 : « Confirmer la commande » -> purchase
        document.getElementById("btn-confirm").addEventListener("click", function () {
            window.dataLayer.push({
                event: "purchase",
                payment_type: selectedPayment,
                ecommerce: {
                    transaction_id: "TEST-" + Date.now(),
                    currency: "MAD",
                    value: cartValue,
                    payment_type: selectedPayment,
                    items: currentItem ? [currentItem] : []
                }
            });
            document.getElementById("order-status").hidden = false;
            this.disabled = true;
        });

        // Boutons « devis » : défilement vers le formulaire
        ["btn-devis", "btn-devis-bottom"].forEach(function (id) {
            var b = document.getElementById(id);
            if (b) b.addEventListener("click", function () {
                document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
            });
        });

        // Formulaire de contact : pas de rechargement, message de confirmation simulé
        var form = document.getElementById("form-contact");
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            document.getElementById("form-success").hidden = false;
            form.reset();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();