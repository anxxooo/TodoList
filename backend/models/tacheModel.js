import mongoose from "mongoose"
const tacheSchema = mongoose.Schema({
    nom:{
        type : String,
        required : true
    }
},
{
    timestamps : true,
})

 const Tache = mongoose.model('Tache', tacheSchema);

 export default Tache;