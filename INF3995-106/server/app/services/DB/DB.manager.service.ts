import { Service } from "typedi";
import { MongoClient, Db, UpdateResult } from 'mongodb';
import { MissionLog } from "@app/classes/MissionLog";

const COLLECTION="my_collection"
const DATABASE="my_DB"

@Service()
export class DbManagerService {
  client: MongoClient;
  db: Db;

  async connect():Promise<void>{
    this.client = new MongoClient('mongodb://localhost:27017');
    try {
      await this.client.connect();
      console.log('connected to local DB');
      this.db = this.client.db(DATABASE);
    } 
    catch (err) {
      console.log('error :', err);
    } 
  }

  async insert(mission:MissionLog):Promise<void>{
    try{
      await this.db.collection<MissionLog>(COLLECTION).insertOne(mission);
    }
    catch(err){
      console.log(err);
    }
  }

  async update(id:string):Promise<UpdateResult>{
    return await this.db.collection(COLLECTION).updateOne({missionId:id},{},{});
  }

  async find(field_name:string):Promise<MissionLog[]>{
    return await this.db.collection<MissionLog>(COLLECTION).find().sort(`${field_name}`).limit(20).toArray();
  }
}
