const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please add a project title'],
            trim: true,
            maxlength: [100, 'Title cannot be more than 100 characters']
        },
        category: {
            type: String,
            required: [true, 'Please add a category']
        },
        desc: {
            type: String,
            required: [true, 'Please add a description']
        },
        tech: {
            type: [String],
            default: []
        },
        gradient: {
            type: String,
            default: 'from-primary-500/20 to-accent-purple/20'
        },
        accent: {
            type: String,
            default: '#5b6ef5'
        },
        githubUrl: {
            type: String,
            default: ''
        },
        liveUrl: {
            type: String,
            default: ''
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Project', ProjectSchema);
