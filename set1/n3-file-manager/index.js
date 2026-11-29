// Joshua Soriano Rosario
// IV BSIT B
// N2
// 11/29/2026

const fs = require("fs");
const path = require("path");

const folder = path.join(__dirname, "files");

const args = process.argv.slice(2);

const command = args[0];
const fileName = args[1];
const content = args[2];

if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder);
}

const createFile = () => {
    const filePath = path.join(folder, fileName);

    if (fs.existsSync(filePath)) {
        console.log("Error: File already exists.");
    } else {
        fs.writeFileSync(filePath, content);
        console.log("File created successfully.");
    }
};

const readFile = () => {
    const filePath = path.join(folder, fileName);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
    } else {
        const data = fs.readFileSync(filePath, "utf8");
        console.log("File contents:", data);
    }
};

const updateFile = () => {
    const filePath = path.join(folder, fileName);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
    } else {
        fs.appendFileSync(filePath, content);
        console.log("File updated successfully.");
    }
};

const deleteFile = () => {
    const filePath = path.join(folder, fileName);

    if (!fs.existsSync(filePath)) {
        console.log("Error: File does not exist.");
    } else {
        fs.unlinkSync(filePath);
        console.log("File deleted successfully.");
    }
};

const listFiles = () => {
    const files = fs.readdirSync(folder);

    if (files.length === 0) {
        console.log("No files found.");
    } else {
        files.forEach((file) => {
            const filePath = path.join(folder, file);
            const data = fs.readFileSync(filePath, "utf8");

            console.log("--------------------");
            console.log("Full Path:", filePath);
            console.log("File Name:", path.basename(filePath));
            console.log("Extension:", path.extname(filePath));
            console.log("Contents:", data);
        });
    }
};

if (command === "create") {
    createFile();
} else if (command === "read") {
    readFile();
} else if (command === "update") {
    updateFile();
} else if (command === "delete") {
    deleteFile();
} else if (command === "list") {
    listFiles();
} else {
    console.log("Error: Unknown command.");
}
