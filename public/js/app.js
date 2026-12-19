const operationSelect = document.querySelector("#operation");
const payloadInput = document.querySelector("#payload");
const description = document.querySelector("#operation-description");
const result = document.querySelector("#result");
const status = document.querySelector("#status");
const recordsBody = document.querySelector("#records");

const examples = {
  "read-by-id": {
    "id": "PASTE_RECORD_ID"
  },
  "read-by-ids": {
    "ids": [
      "PASTE_RECORD_ID"
    ]
  },
  "read-by-index": {
    "index": 0
  },
  "read-by-path": {
    "propertyPath": "description",
    "value": "Consultation"
  },
  "append": {
    "row": {
      "description": "Consultation",
      "amount": 500,
      "status": "pending"
    }
  },
  "append-with-time-stamp": {
    "row": {
      "description": "Review",
      "amount": 300
    }
  },
  "append-with-ts-token": {
    "row": {
      "description": "Token",
      "amount": 100
    }
  },
  "append-many": {
    "items": [
      {
        "description": "Item A",
        "amount": 100
      },
      {
        "description": "Item B",
        "amount": 200
      }
    ]
  },
  "prepend": {
    "row": {
      "description": "First item",
      "amount": 50
    }
  },
  "insert-at": {
    "index": 0,
    "row": {
      "description": "Inserted item",
      "amount": 75
    }
  },
  "update-by-id": {
    "id": "PASTE_RECORD_ID",
    "changes": {
      "status": "paid"
    }
  },
  "replace-by-id": {
    "id": "PASTE_RECORD_ID",
    "replacement": {
      "description": "Replacement",
      "amount": 600
    }
  },
  "merge-by-id": {
    "id": "PASTE_RECORD_ID",
    "changes": {
      "notes": "Updated note"
    }
  },
  "update-many": {
    "updates": [
      {
        "id": "PASTE_RECORD_ID",
        "changes": {
          "status": "paid"
        }
      }
    ]
  },
  "update-with-time-stamp": {
    "id": "PASTE_RECORD_ID",
    "changes": {
      "status": "reviewed"
    }
  },
  "delete-by-id": {
    "id": "PASTE_RECORD_ID"
  },
  "delete-by-ids": {
    "ids": [
      "PASTE_RECORD_ID"
    ]
  },
  "delete-by-path": {
    "propertyPath": "status",
    "value": "cancelled"
  },
  "delete-at": {
    "index": 0
  }
};
let operations = [];

function showResult(value, ok = true) {
  result.textContent = JSON.stringify(value, null, 2);
  status.textContent = ok ? "Success" : "Error";
  status.className = `badge ${ok ? "text-bg-success" : "text-bg-danger"}`;
}

async function loadCatalog() {
  const response = await fetch("/api/operations");
  operations = await response.json();
  operationSelect.innerHTML = operations.map((item) => `<option value="${item.path.slice(1)}">${item.name}</option>`).join("");
  document.querySelector("#operation-count").textContent = `${operations.length} operations`;
  updateOperation();
}

function updateOperation() {
  const operation = operationSelect.value;
  const item = operations.find((entry) => entry.path === `/${operation}`);
  description.textContent = item?.description ?? "";
  payloadInput.value = JSON.stringify(examples[operation] ?? {}, null, 2);
}

async function runOperation(operation = operationSelect.value) {
  const item = operations.find((entry) => entry.path === `/${operation}`);
  if (!item) return;
  let body = {};
  try { body = JSON.parse(payloadInput.value || "{}"); }
  catch (error) { showResult({ error: `Invalid JSON: ${error.message}` }, false); return; }
  try {
    const response = await fetch(`/api/receipts/${operation}`, { method: item.method, headers: { "Content-Type": "application/json" }, ...(item.method === "get" ? {} : { body: JSON.stringify(body) }) });
    const data = await response.json();
    showResult(data, response.ok && data.ok !== false);
    await refreshRecords();
  } catch (error) { showResult({ error: error.message }, false); }
}

async function refreshRecords() {
  try {
    const response = await fetch("/api/receipts/read-all");
    const data = await response.json();
    const rows = data.result ?? [];
    recordsBody.innerHTML = rows.length ? rows.map((row) => `<tr><td><code>${escapeHtml(String(row.id ?? "—"))}</code></td><td>${escapeHtml(String(row.description ?? row.name ?? "—"))}</td><td><code>${escapeHtml(JSON.stringify(row))}</code></td></tr>`).join("") : '<tr><td colspan="3" class="text-secondary">No records in receipts.json</td></tr>';
  } catch (error) { recordsBody.innerHTML = `<tr><td colspan="3">${escapeHtml(error.message)}</td></tr>`; }
}

function escapeHtml(value) { return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[char]); }

operationSelect.addEventListener("change", updateOperation);
document.querySelector("#run-operation").addEventListener("click", () => runOperation());
document.querySelector("#load-records").addEventListener("click", () => runOperation("read-all"));
document.querySelector("#refresh-records").addEventListener("click", refreshRecords);
document.querySelector("#clear-output").addEventListener("click", () => { result.textContent = ""; status.textContent = "Waiting"; status.className = "badge text-bg-secondary"; });

await loadCatalog();
await refreshRecords();
