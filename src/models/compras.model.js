import { model } from "mongoose";

const compraSchema = new Schema({
        tipoCafe:{
            type: String,
            required: true
        },
        fecha:{
            type: Date,
            required: true
        },
        cantidad:{
            type: Number,
            required: true
        },
        valor:{
            type: Number,
            required: true
        },
        usuario:{
            type: Schema.Types.ObjectId,
            ref: 'Usuarios'
        }
    },
    {
        versionKey: false,
        timestamps: true

});

export default model('Compras',compraSchema);