const grpc = require("@grpc/grpc-js")
const protoLoader = require("@grpc/proto-loader")
const path = require("path")


const PROTO_PATH  = path.join(__dirname , "proto/calculator.proto")

const packageDefention = protoLoader.loadSync(PROTO_PATH);
const proto = grpc.loadPackageDefinition(packageDefention).calculator;


const server = new grpc.Server();

server.addService(proto.CalculatorService.service ,{
    Add : (call , callback) =>{
        const {a , b } = call.request   ;
        const result = a + b ;
        callback(null , {result})
    }
} );


server.bindAsync(
    "0.0.0.0:50051",
    grpc.ServerCredentials.createInsecure(),
    ()=> {
        console.log("grpc server running on 50051");
        server.start();
    }
)