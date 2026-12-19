const TOKEN = "8630865236:AAHnJJkrjKM3vttL6qUnZsLz4ldKmleLXtQ";
const CHAT_ID = "7925323971";

const sheetlink = "https://script.google.com/macros/s/AKfycbwxyPI-vvgJP9hDObsiUeV0FhEE8-OFGRQD-TyxQp2HPV7RMAfD3H9-mqFo7wpEJefLxg/exec";

const form = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const submitBtn = form.querySelector("button[type='submit']");
const contactMain = document.querySelector(".contact-main");
const account = window.SayohatAccount;

async function gateContactPage() {
    const user = await account.requireLogin();
    if (!user) {
        contactMain.hidden = true;
    }
}
gateContactPage();

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!(await account.requireLogin())) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Kutib turing...";

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const text = `📩 <b>Yangi murojaat</b>

👤 <b>Ism:</b> ${name}
📞 <b>Telefon:</b> ${phone}
📧 <b>Email:</b> ${email}
📝 <b>Mavzu:</b> ${subject}

💬 <b>Xabar:</b>
${message}`;


    try {

        // Telegramga yuborish
        await fetch(
            `https://api.telegram.org/bot${TOKEN}/sendMessage`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: text,
                    parse_mode: "HTML",
                }),
            }
        );
        // Excel / Google Sheets ga yozish

        messageBox.style.color = "#4ADE80";
        messageBox.textContent = "✅ Xabaringiz yuborildi!";
        form.reset();


    } catch (error) {
        
        messageBox.style.color = "#FF6B6B";
        messageBox.textContent = "❌ Xatolik yuz berdi";

    }
    let data = {
        ismingiz: name,
        telefon: phone,
        email,
        mavzu: subject,
        xabar: message
    }

    try {
        fetch(sheetlink, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(data)
        } )
            .then(response => {
                if (!response.ok) {
                    console.log(response);
                    throw new Error("Network response was not ok");
                }
            })
    } catch (error) {
        messageBox.style.color = "#FF6B6B";
        messageBox.textContent = "❌ Sanda internet ishlamoyapti bor sotib ol internet ";
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Yuborish";
}); 