const mongoose = require('mongoose');

const ClientInvoiceSchema = new mongoose.Schema({
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ClientUser',
        required: true,
    },
    invoiceNumber: { type: String, required: true, unique: true },
    billingDate: { type: Date, default: Date.now },
    dueDate: { type: Date },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    status: {
        type: String,
        enum: ['paid', 'pending', 'overdue'],
        default: 'pending',
    },
    description: { type: String, default: '' },
    project: { type: String, default: '' },
    items: [{
        description: String,
        quantity: Number,
        unitPrice: Number,
        total: Number,
    }],
    paidAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('ClientInvoice', ClientInvoiceSchema);
