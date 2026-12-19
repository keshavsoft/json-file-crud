import columns from "./columns.json" with { type: "json" };

const start = async () => {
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