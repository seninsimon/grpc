const grpc = require("@grpc/grpc-js")
const protoLoader = require("@grpc/proto-loader")
const path = require("path")


const PROTO_PATH  = path.join(__dirname , "proto/calculator.proto")

const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const proto = grpc.loadPackageDefinition(packageDefinition).calculator;

const client = new proto.CalculatorService(
    "localhost:50051",
    grpc.credentials.createInsecure()
)


client.Add({a:5,b:5} , (err , response)=> {
    if(err)
    {
        console.log(err)
        return
    }
    console.log("result" , response.result)
})