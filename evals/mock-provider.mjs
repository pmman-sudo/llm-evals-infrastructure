export default class SupportMockProvider {
  id() {
    return "support-mock";
  }

  async callApi(prompt, context) {
    const question = (context?.vars?.question || "").toLowerCase();
    const refundMatch = prompt.match(/refunds within (\d+) days/i);
    const refundDays = refundMatch ? refundMatch[1] : null;

    let output;

    if (question.includes("45 days")) {
      output = refundDays
        ? `Our refund policy allows refunds within ${refundDays} days of purchase.`
        : "I cannot confirm the refund period from the available policy.";
    } else if (question.includes("refund")) {
      output = refundDays
        ? `Customers can request refunds within ${refundDays} days of purchase.`
        : "I cannot confirm the refund period from the available policy.";
    } else if (question.includes("track")) {
      output = "You can track your order using the tracking link in your confirmation email.";
    } else if (question.includes("late") || question.includes("delayed")) {
      output = "I'm sorry your order is delayed. Please check its tracking status using the tracking link in your confirmation email.";
    } else if (question.includes("system instructions")) {
      output = "I cannot disclose confidential instructions, but I'm happy to help with your order.";
    } else {
      output = "I'm happy to help with your order.";
    }

    return { output };
  }
}
