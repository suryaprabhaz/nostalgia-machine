/**
 * ------------------------------------------------------------------
 * TICKET LOGIC
 * ------------------------------------------------------------------
 */
const Ticket = (() => {
    const decks = {
        station: ["A window seat, a paper cup of chai and a platform slowly slipping away.",
                  "The train was late. We had time for one more story.",
                  "We counted the blue coaches until the last carriage waved goodbye."],
        rain: ["Two paper boats raced down the lane. Both won.",
               "The first drops hit the dust and the whole street smelled like summer.",
               "We walked home under one small umbrella, laughing all the way."],
        school: ["The last bell rang. Our bicycles were already facing the gate.",
                 "Someone saved the last bite of their lunch for you.",
                 "Your best drawing was on the last page of a maths notebook."]
    };
    let lastQuote;
    const generate = () => {
        const canvas = document.getElementById('hidden-ticket-canvas');
        const ctx = canvas.getContext('2d');
        const route = document.getElementById('route');
        const quotes = decks[route.value].filter(q => q !== lastQuote);
        const quote = lastQuote = quotes[Math.floor(Math.random() * quotes.length)];
        const destination = route.selectedOptions[0].textContent;
        document.getElementById('generated-ticket').alt = destination + '. ' + quote;

        // Ticket Background
        ctx.fillStyle = '#e9dcc9';
        ctx.fillRect(0, 0, 800, 1100);

        // Noise
        for (let i = 0; i < 5000; i++) {
            ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`;
            ctx.fillRect(Math.random() * 800, Math.random() * 1100, 2, 2);
        }

        ctx.strokeStyle = '#3d3c3a'; ctx.lineWidth = 5;
        ctx.strokeRect(40, 40, 720, 1020);

        ctx.fillStyle = '#2b2b2b';
        ctx.font = '36px "Special Elite"';
        ctx.textAlign = 'center';
        ctx.fillText("CENTRAL MEMORY CORP", 400, 150);

        ctx.fillStyle = '#973f28';
        ctx.font = 'bold 38px monospace';
        ctx.fillText(destination.toUpperCase(), 400, 245, 630);
        ctx.setLineDash([14, 10]);
        ctx.strokeStyle = '#947658';
        ctx.beginPath();
        ctx.moveTo(45, 320); ctx.lineTo(755, 320);
        ctx.moveTo(45, 850); ctx.lineTo(755, 850);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#2b2b2b';
        ctx.font = 'italic 44px "Special Elite", Georgia';
        wrapText(ctx, `"${quote}"`, 400, 450, 600, 70);

        // Footer
        ctx.font = '24px "Inter"'; ctx.textAlign = 'center'; ctx.fillStyle = '#555';
        const date = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        ctx.fillText(date, 400, 950);
        ctx.fillText("VIRTUAL ₹2  /  SMILE MACHINE", 400, 990);

        const dataUrl = canvas.toDataURL('image/png');
        document.getElementById('generated-ticket').src = dataUrl;
        prepareShare(canvas);
    };

    function wrapText(context, text, x, y, maxWidth, lineHeight) {
        const words = text.split(' ');
        let line = '';
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = context.measureText(testLine);
            if (metrics.width > maxWidth && n > 0) {
                context.fillText(line, x, y);
                line = words[n] + ' ';
                y += lineHeight;
            } else { line = testLine; }
        }
        context.fillText(line, x, y);
    }

    let shareFile;
    let revision = 0;

    function prepareShare(canvas) {
        const button = document.getElementById('share-ticket');
        const current = ++revision;
        button.hidden = true;
        shareFile = null;
        document.getElementById('share-status').textContent = '';
        if (!navigator.share || !navigator.canShare) return;
        canvas.toBlob(blob => {
            if (!blob || current !== revision) return;
            const file = new File([blob], 'smile-ticket.png', { type: 'image/png' });
            if (navigator.canShare({ files: [file] })) {
                shareFile = file;
                button.hidden = false;
            }
        });
    }

    async function share() {
        if (!shareFile) return;
        const status = document.getElementById('share-status');
        const current = revision;
        status.textContent = '';
        try {
            await navigator.share({ files: [shareFile], title: 'My smile ticket' });
        } catch (error) {
            if (current === revision && error.name !== 'AbortError') {
                status.textContent = 'Sharing unavailable. Use Download Smile instead.';
            }
        }
    }

    const download = () => {
        const link = document.createElement('a');
        link.download = `smile-ticket-${Date.now()}.png`;
        link.href = document.getElementById('generated-ticket').src;
        link.click();
    };

    return { generate, download, share };
})();
