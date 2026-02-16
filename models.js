const mongoose  = require('mongoose');
const { truncate } = require('node:fs/promises');

const EnrollSchema = mongoose.Schema({
    studentId : {
        type:String,
        require:true,
        unique:true
    },
    courseId:{
        type:String,
        require:true
    },
    sem:{
        type:String,
        default:"1"
    },
    grade:{
        type:String,
        require:true
    }
});

module.exports = mongoose.model('Enroll',EnrollSchema);