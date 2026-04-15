const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const donorSchema = new Schema({
   
    name: String,
    age: Number,
    bloodGroup: String, 
    gender: String,
    ename: String,
    ephone: String,
    erel: String,
    height: Number,
    weight: Number,
    medhis: Number,
    hiv: String,
    hepatitis: String,
    syphilis: String,
    tb: String,
    sepsis: String,
    cancer: String,
    autoimmune: String,
    cillenss: String,
    presmed: String,
    allergies: String,
    transplant: String,
    travelled: String,
    
    blood: Boolean,
    plasma: Boolean,
    eye: Boolean,
    wholeBody: Boolean,
    specificOrgans: Boolean,
    specificTissues: Boolean,
    tissuesForResearch: Boolean,
    skeletonForArticulation: Boolean,

    understandsDonationPurpose: Boolean,
    understandsMedicalUse: Boolean,
    understandsNoCompensation: Boolean,
    understandsSuitabilityDetermination: Boolean,
    authorizesMedicalRecordsRelease: Boolean,
    authorizedOrganization: String,

    nextOfKinName: String,
    nextOfKinRelationship: String,
    nextOfKinPhoneNumber: String,

    informationAccurate: Boolean
});

const Donor = mongoose.model("Donor", donorSchema);
module.exports = Donor;