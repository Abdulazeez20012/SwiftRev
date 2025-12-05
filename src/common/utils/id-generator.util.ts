export class IdGenerator {
  static generateTransactionId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 9);
    return `TXN-${timestamp}-${random}`.toUpperCase();
  }

  static generateBillNumber(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 9);
    return `BILL-${timestamp}-${random}`.toUpperCase();
  }

  static generatePatientId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 9);
    return `PAT-${timestamp}-${random}`.toUpperCase();
  }

  static generateAgentId(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 9);
    return `AGT-${timestamp}-${random}`.toUpperCase();
  }

  static generateInvoiceNumber(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 9);
    return `INV-${timestamp}-${random}`.toUpperCase();
  }
}
