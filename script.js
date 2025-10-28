//uploading file
function uploadFile() {
    let fileInput = document.getElementById("fileInput");
    let file = fileInput.files[0]; // Get the selected file
    
    if (!file) {
        alert("Please select a file to upload.");
        return;
    }

    let reader = new FileReader();
    reader.onload = function(event) {
        let fileData = event.target.result; // Get file content (Base64)

        // Get existing files from localStorage (if any)
        let storedFiles = JSON.parse(localStorage.getItem("uploadedFiles")) || [];

        // Add new file data
        storedFiles.push({
            name: file.name,
            data: fileData
        });

        // Save updated file list back to localStorage
        localStorage.setItem("uploadedFiles", JSON.stringify(storedFiles));

        showFiles(); // Update file list display
    };

    reader.readAsDataURL(file); // Convert file to Base64
}

function showFiles() {
    let storedFiles = JSON.parse(localStorage.getItem("uploadedFiles")) || [];
    let fileList = document.getElementById("fileList");
    fileList.innerHTML = ""; // Clear previous list

    // Loop through stored files and display them
    storedFiles.forEach((file, index) => {
        let listItem = document.createElement("li");
        let link = document.createElement("a");
        link.href = file.data;
        link.innerText = file.name;
        link.target = "_blank"; // Open in a new tab
        listItem.appendChild(link);
        
        // Add delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.onclick = function () {
            deleteFile(index);
        };
        listItem.appendChild(deleteBtn);

        fileList.appendChild(listItem);
    });
}

function deleteFile(index) {
    let storedFiles = JSON.parse(localStorage.getItem("uploadedFiles")) || [];
    storedFiles.splice(index, 1); // Remove selected file
    localStorage.setItem("uploadedFiles", JSON.stringify(storedFiles)); // Update storage
    showFiles(); // Refresh file list
}

// Load stored files when page opens
window.onload = showFiles;

//--------------------------------------------------------------------------------------------------------------------
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateSummary() {
    let income = transactions.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0);
    let expense = transactions.filter(t => t.type === "expense").reduce((acc, t) => acc + t.amount, 0);
    document.getElementById("total-income").textContent = income;
    document.getElementById("total-expense").textContent = expense;
    document.getElementById("balance").textContent = income - expense;
}

function renderTransactions(filter = "all") {
    let list = document.getElementById("transaction-list");
    list.innerHTML = "";
    transactions.filter(t => filter === "all" || t.type === filter).forEach((t, index) => {
        let li = document.createElement("li");
        li.className = "list";
        li.innerHTML = `${t.description} - <span class="${t.type === "income" ? "text-success" : "text-danger"}">${t.amount}</span>
            <button class="btn text-white border border-dark" 
        style="width: 70px; height: 30px; margin-left: 30px; margin-top: 30px; border-radius: 10px; background-color: rgb(212, 51, 7);" onclick="deleteTransaction(${index})">Delete</button>`;
        list.appendChild(li);
    });
    updateSummary();
}

function addTransaction() {
    let description = document.getElementById("description").value.trim();
    let amount = parseFloat(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    if (description === "" || isNaN(amount) || amount <= 0) return alert("Enter valid details");
    transactions.push({ description, amount, type });
    localStorage.setItem("transactions", JSON.stringify(transactions));
    renderTransactions();
    resetFields();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    renderTransactions();
}

function resetFields() {
    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("type").value = "income";
}

function filterEntries() {
    let filter = document.querySelector('input[name="filter"]:checked').value;
    renderTransactions(filter);
}

window.onload = () => renderTransactions();

//----------------------------------------------------------------------------------------------------------------
//date and time
function updateDateTime() {
    let now = new Date();
    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();
    document.getElementById("date").innerText = date;
    document.getElementById("time").innerText = time;
}
setInterval(updateDateTime, 1000); // Update every second
//----------------------------------------------------------------------------------------------------------



//-----------------------------------------------------------------------------------------------------------------
//drawing
const canvas = document.getElementById("drawArea");
        const ctx = canvas.getContext("2d");
        let drawing = false;
        let eraseMode = false;

        // Adjusting for correct mouse coordinates
        function getMousePos(event) {
            const rect = canvas.getBoundingClientRect();
            return {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top
            };
        }

        canvas.addEventListener("mousedown", (event) => {
            drawing = true;
            ctx.beginPath();
            const pos = getMousePos(event);
            ctx.moveTo(pos.x, pos.y);
        });

        canvas.addEventListener("mouseup", () => {
            drawing = false;
            ctx.beginPath();
        });

        canvas.addEventListener("mousemove", (event) => {
            if (!drawing) return;
            const pos = getMousePos(event);

            ctx.lineWidth = 5;
            ctx.lineCap = "round";
            ctx.strokeStyle = eraseMode ? "white" : "black";

            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
        });

        function setMode(mode) {
            eraseMode = (mode === 'erase');
        }

        function clearCanvas() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }