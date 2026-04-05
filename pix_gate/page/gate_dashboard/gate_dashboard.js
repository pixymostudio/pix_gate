let last_call = null;

frappe.pages['gate-dashboard'].on_page_load = function(wrapper) {

    let page = frappe.ui.make_app_page({
        parent: wrapper,
        title: 'Gate Analytics Dashboard',
        single_column: true
    });

    // ==========================
    // 🎨 SCOPED CSS
    // ==========================
    $("<style>").html(`
    .gate-dashboard-wrapper .dashboard {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        padding: 20px;
        background: #f4f6f9;
    }

    .gate-dashboard-wrapper .card {
        background: white;
        border-radius: 14px;
        padding: 25px;
        box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        text-align: center;
        transition: 0.3s;
    }

    .gate-dashboard-wrapper .card:hover {
        transform: translateY(-6px);
    }

    .gate-dashboard-wrapper .icon {
        width: 45px;
        height: 45px;
        margin: auto;
        border-radius: 50%;
        background: #e6f0ff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
    }

    .gate-dashboard-wrapper .card h2 {
        font-size: 30px;
        margin: 10px 0;
        font-weight: 700;
    }

    .gate-dashboard-wrapper .card p {
        color: #777;
        font-size: 14px;
    }

    .gate-dashboard-wrapper .separator {
        grid-column: span 4;
        height: 2px;
        background: #ddd;
        margin: 10px 0;
        border-radius: 2px;
    }

    .gate-dashboard-wrapper .bottom {
        grid-column: span 4;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
    }
    `).appendTo("head");

    // ==========================
    // HTML
    // ==========================
    $(page.body).html(`
        <div class="gate-dashboard-wrapper">
            <div class="dashboard" id="dashboard"></div>
        </div>
    `);

    // Load first time
    load_dashboard();

    // Auto refresh
    setInterval(() => {
        load_dashboard();
    }, 2000);
};



// ==========================
// LOAD DATA
// ==========================
function load_dashboard() {

    if (last_call) {
        last_call.abort();
    }

    // 🔥 GET SETTINGS FIRST
    frappe.call({
        method: "frappe.client.get",
        args: {
            doctype: "Pix Gate Settings",
            name: "Pix Gate Settings"
        },
        callback: function(s) {

            let settings = s.message;

            let gates = [
                settings.gate_1,
                settings.gate_2,
                settings.gate_3,
                settings.gate_4,
                settings.gate_5,
                settings.gate_6,
                settings.gate_7,
                settings.gate_8
            ];

            // 🔥 NOW LOAD ENTRIES
            last_call = frappe.call({
                method: "frappe.client.get_list",
                freeze: false,
                async: true,
                args: {
                    doctype: "Gate Entry Log",
                    fields: ["gate", "creation"],
                    filters: [
                        ["creation", ">", frappe.datetime.get_today()]
                    ],
                    limit_page_length: 2000,
                    no_cache: 1
                },
                callback: function(r) {

                    let data = r.message || [];

                    let gate_counts = {};

                    data.forEach(row => {
                        gate_counts[row.gate] = (gate_counts[row.gate] || 0) + 1;
                    });

                    let total = data.length;

                    render_cards(gates, gate_counts, total);
                }
            });
        }
    });
}



// ==========================
// RENDER UI
// ==========================
function render_cards(gates, counts, total) {

    let html = "";

    // 🔼 GATES (8)
    gates.forEach((g, index) => {
        let label = g || `Gate ${index + 1}`;
        let value = counts[label] || 0;
        html += card("🚪", value, label);
    });

    // ➖ separator
    html += `<div class="separator"></div>`;

    // 🔽 bottom cards
    html += `
        <div class="bottom">
            ${card("📊", total, "Total Entries")}
            ${card("📅", total, "Today Entries")}
        </div>
    `;

    document.getElementById("dashboard").innerHTML = html;
}



// ==========================
// CARD
// ==========================
function card(icon, value, label) {
    return `
        <div class="card">
            <div class="icon">${icon}</div>
            <h2>${value}</h2>
            <p>${label}</p>
        </div>
    `;
}