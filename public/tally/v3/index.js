import columns from "./columns.json" with { type: "json" };

const navItems = [
    { id: "nav-ledgers", label: "Ledgers", class: "bi bi-table fs-4 d-block mx-auto mb-1" },
    { id: "nav-stock-items", label: "Stock Items", class: "bi bi-box-seam fs-4 d-block mx-auto mb-1" },
    { id: "nav-units", label: "Units", class: "bi bi-rulers fs-4 d-block mx-auto mb-1" }
];

const start = async () => {
    window.ks.jsonRenderers.build.simple.render({
        mainKey: "menu",
        subKey: "bs5Responsive",
        raka: {
            items: navItems
        },
        targetHtmlId: "navbar-container",
        appendPosition: "replace",
        showLog: false
    });

    const response = await fetch("/tally/masters/ledgers");
    const data = await response.json();

    window.ks.jsonRenderers.build.simple.render({
        mainKey: "table",
        subKey: "simple",
        raka: {
            data,
            columns
        },
        targetHtmlId: "table-container-1",
        appendPosition: "replace",
        showLog: false
    });
};

start().then();