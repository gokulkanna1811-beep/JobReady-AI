
console.log("JobReady AI is ready!");

const appName = "JobReady AI";

document.addEventListener("DOMContentLoaded", function () {
    console.log(appName + " loaded successfully!");
});
const resumeFile = document.getElementById("resumeFile");
const fileName = document.getElementById("fileName");

if (resumeFile && fileName) {
    resumeFile.addEventListener("change", function () {
        if (resumeFile.files.length > 0) {
            fileName.textContent =
                "Selected: " + resumeFile.files[0].name;
        } else {
            fileName.textContent = "Choose your resume PDF file";
        }
    });
}

const analyzeBtn = document.getElementById("analyzeBtn");
const jobDescription = document.getElementById("jobDescription");
const analysisResult = document.getElementById("analysisResult");


if (analyzeBtn && jobDescription && analysisResult) {
    analyzeBtn.addEventListener("click", function () {
        const jobText = jobDescription.value.toLowerCase();

        if (!resumeText.trim()) {
            analysisResult.textContent =
                "Please upload your resume PDF first.";
            return;
        }

        if (!jobText.trim()) {
            analysisResult.textContent =
                "Please paste a job description first!";
            return;
        }

        const skills = [
            "sql",
            "excel",
            "power bi",
            "python",
            "tableau",
            "java",
            "javascript",
            "html",
            "css",
            "machine learning",
            "data analysis",
            "data visualization",
            "communication",
            "problem solving"
        ];

        const requiredSkills = skills.filter(skill =>
            jobText.includes(skill)
        );

        const resumeLower = resumeText.toLowerCase();

        const matchedSkills = requiredSkills.filter(skill =>
            resumeLower.includes(skill)
        );

        const missingSkills = requiredSkills.filter(skill =>
            !resumeLower.includes(skill)
        );

        const total = requiredSkills.length;
        const percentage = total === 0
            ? 0
            : Math.round((matchedSkills.length / total) * 100);

        analysisResult.innerHTML = `
            <h3>Resume Match Results</h3>
            <h2>${percentage}% Match</h2>
            <p>Required skills found: ${total}</p>
            <p><strong>Matched skills:</strong> ${
                matchedSkills.length
                    ? matchedSkills.join(", ")
                    : "None found"
            }</p>
            <p><strong>Skills to improve:</strong> ${
                missingSkills.length
                    ? missingSkills.join(", ")
                    : "None"
            }</p>
            <p>Tip: Add relevant skills to your resume only if you genuinely have them.</p>
        `;
    });
}


let resumeText = "";

if (typeof pdfjsLib !== "undefined") {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

if (resumeFile) {
    resumeFile.addEventListener("change", async function () {
        const file = resumeFile.files[0];

        if (!file) {
            resumeText = "";
            return;
        }

        if (file.type !== "application/pdf") {
            alert("Please select a PDF resume.");
            resumeFile.value = "";
            resumeText = "";
            return;
        }

        try {
            fileName.textContent = "Reading your resume...";

            const buffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({
                data: new Uint8Array(buffer)
            }).promise;

            let extractedText = "";

            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const content = await page.getTextContent();

                extractedText += content.items
                    .map(item => item.str)
                    .join(" ") + "\n";
            }

            resumeText = extractedText;
            console.log("Extracted resume text:", resumeText);
            fileName.textContent =
                "Resume loaded successfully! (" + pdf.numPages + " pages)";
        } catch (error) {
            console.error(error);
            resumeText = "";
            fileName.textContent = "Could not read PDF. Please try another PDF.";
        }
    });
}
