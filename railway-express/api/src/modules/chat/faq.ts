export interface Faq {
    question: string;
    answer: string;
    keywords: string[];
}

// Internal FAQ list. Add or edit entries here to update the chatbot's answers.
export const faqs: Faq[] = [
    {
        question: "Do you offer refunds?",
        answer: "No. We do not have a refund policy. Once a booking is paid, the payment is non-refundable.",
        keywords: ["refund", "money back", "return my money", "reimburs"],
    },
    {
        question: "Can I cancel my booking and get my money back?",
        answer: "Bookings cannot be cancelled for a refund. All confirmed and paid bookings are final and non-refundable.",
        keywords: ["cancel", "cancellation"],
    },
    {
        question: "Are trains available after midnight?",
        answer: "No. We do not operate any trains between 12:00 a.m. (midnight) and 6:00 a.m. Please book a train outside these hours.",
        keywords: ["midnight", "after midnight", "night train", "overnight", "1 am", "2 am", "3 am", "4 am", "5 am", "12 am", "12am", "6 am", "between 12", "night"],
    },
    {
        question: "What payment methods are accepted?",
        answer: "Payments are processed securely through SSLCommerz. You can pay with bKash, Nagad, Rocket, or debit/credit cards.",
        keywords: ["payment", "pay", "bkash", "nagad", "rocket", "card", "sslcommerz", "how can i pay"],
    },
    {
        question: "Can I change my travel date or transfer my ticket?",
        answer: "No. Tickets cannot be transferred to another person, and the travel date or train cannot be changed after booking.",
        keywords: ["transfer", "change date", "reschedule", "change my ticket", "another person", "name change"],
    },
    {
        question: "How much luggage can I carry?",
        answer: "Each passenger may carry up to 2 bags. Oversized luggage and cargo are not allowed on passenger trains.",
        keywords: ["luggage", "baggage", "bag", "bags", "suitcase"],
    },
    {
        question: "What happens if I miss my train?",
        answer: "A missed train is treated as a no-show. The ticket becomes invalid and no refund or rebooking is provided.",
        keywords: ["miss my train", "missed train", "late", "no-show", "no show"],
    },
    {
        question: "How do I get my ticket after payment?",
        answer: "After a successful payment, your booking is confirmed and your e-ticket is available in your account dashboard.",
        keywords: ["e-ticket", "eticket", "get my ticket", "ticket confirmation", "confirm booking", "booking confirmed"],
    },
    {
        question: "Can I choose my seat?",
        answer: "Seats are assigned automatically based on availability at the time of booking. Specific seat selection is not available.",
        keywords: ["choose seat", "select seat", "seat selection", "window seat", "specific seat", "pick my seat"],
    },
    {
        question: "Do children need a ticket?",
        answer: "Every passenger, including children, needs a ticket to board. There is no child discount at this time.",
        keywords: ["child", "children", "kid", "kids", "infant", "baby"],
    },
];

// Simple keyword-based FAQ match. Returns the best matching FAQ or null.
export const findMatchingFaq = (message: string): Faq | null => {
    const text = message.toLowerCase();
    let best: Faq | null = null;
    let bestScore = 0;

    for (const faq of faqs) {
        const score = faq.keywords.filter((keyword) => text.includes(keyword.toLowerCase())).length;
        if (score > bestScore) {
            best = faq;
            bestScore = score;
        }
    }

    return best;
};
