const SUPABASE_URL = "https://jzeajemvolyfgywqpheu.supabase.co";
const SUPABASE_KEY = "sb_publishable_rKD5lPcFq96PUx8kIfQZuA_dBjcDZkp";

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const positionSelect = document.getElementById("position");
const description = document.getElementById("job-description");

if (positionSelect && description) {

    positionSelect.addEventListener("change", function () {

        switch (this.value) {

            case "website":
                description.innerHTML = `
                    <h5>Website Developer</h5>

                    <p>Responsible for building responsive, modern, and high-performance websites for businesses.</p>

                    <strong>Responsibilities</strong>
                    <ul>
                        <li>Develop responsive websites</li>
                        <li>Maintain and update websites</li>
                        <li>Fix bugs and improve performance</li>
                    </ul>

                    <strong>Requirements</strong>
                    <ul>
                        <li>HTML</li>
                        <li>CSS</li>
                        <li>JavaScript</li>
                        <li>Bootstrap</li>
                    </ul>
                `;
                break;

            case "graphic":
                description.innerHTML = `
                    <h5>Graphic Designer</h5>

                    <p>Create creative and professional graphic designs for digital and print marketing.</p>

                    <strong>Responsibilities</strong>
                    <ul>
                        <li>Design social media graphics</li>
                        <li>Create marketing materials</li>
                        <li>Maintain brand consistency</li>
                    </ul>

                    <strong>Requirements</strong>
                    <ul>
                        <li>Canva</li>
                        <li>Adobe Photoshop</li>
                        <li>Adobe Illustrator</li>
                        <li>Creative mindset</li>
                    </ul>
                `;
                break;

            case "mobile":
                description.innerHTML = `
                    <h5>Mobile App Developer</h5>

                    <p>Develop modern cross-platform mobile applications using Flutter.</p>

                    <strong>Responsibilities</strong>
                    <ul>
                        <li>Develop Flutter applications</li>
                        <li>Maintain application performance</li>
                        <li>Integrate APIs</li>
                    </ul>

                    <strong>Requirements</strong>
                    <ul>
                        <li>Flutter</li>
                        <li>Dart</li>
                        <li>Firebase is an advantage</li>
                    </ul>
                `;
                break;

            case "business":
                description.innerHTML = `
                    <h5>Business Development Executive</h5>

                    <p>Help Gimeno Design Solutions grow by finding new clients and building long-term business relationships.</p>

                    <strong>Responsibilities</strong>
                    <ul>
                        <li>Generate new business leads</li>
                        <li>Contact potential clients</li>
                        <li>Present company services</li>
                        <li>Build strong client relationships</li>
                        <li>Meet monthly sales targets</li>
                    </ul>

                    <strong>Requirements</strong>
                    <ul>
                        <li>Excellent communication skills</li>
                        <li>Sales or marketing experience is a plus</li>
                        <li>Professional attitude</li>
                        <li>Self-motivated and goal-oriented</li>
                    </ul>
                `;
                break;

            default:
                description.innerHTML =
                    "Please select a position to view the job description.";

        }

    });

}


const form = document.getElementById("careerForm");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const submitButton = form.querySelector('button[type="submit"]');

        const name = form.elements["name"].value.trim();
        const email = form.elements["email"].value.trim();
        const positionValue = form.elements["position"].value;

const positionNames = {
    website: "Website Developer",
    graphic: "Graphic Designer",
    mobile: "Mobile App Developer",
    business: "Business Development Executive"
};

const position = positionNames[positionValue];
        const aboutYourself = form.elements["message"].value.trim();
        const file = form.elements["attachment"].files[0];

        if (!name || !email || !position || !aboutYourself || !file) {
            alert("Please complete all required fields.");
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Submitting Application...";

        let resumePath = "";

        try {
            const cleanFileName = file.name.replace(
                /[^a-zA-Z0-9._-]/g,
                "_"
            );

            resumePath = `${Date.now()}_${cleanFileName}`;

            const { error: uploadError } = await supabase.storage
                .from("resumes")
                .upload(resumePath, file, {
                    cacheControl: "3600",
                    upsert: false
                });

            if (uploadError) {
                throw uploadError;
            }

            // Save application details
            const { error: insertError } = await supabase
                .from("career_applications")
                .insert([
                    {
                        name: name,
                        email: email,
                        position: position,
                        resume_path: resumePath,
                        about_yourself: aboutYourself
                    }
                ]);

            if (insertError) {
                await supabase.storage
                    .from("resumes")
                    .remove([resumePath]);

                throw insertError;
            }

            form.reset();

            window.location.href = "../career-success/";

        } catch (error) {
            console.error("Application submission error:", error);

            alert(
                error.message ||
                "Application submission failed. Please try again."
            );

            submitButton.disabled = false;
            submitButton.textContent = "Submit Application";
        }
    });
}