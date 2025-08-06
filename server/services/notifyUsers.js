import cron from "node-cron";
import { Borrow } from "../models/borrowModel.js";
import { sendEmail } from "../utils/sendEmail.js";
import { User } from "../models/userModels.js";



export const notifyUsers = () => {
    cron.schedule("*/30 * * * *" , async () => {
       try {
            const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
            const borrowers = await Borrow.find({
                dueDate:{
                    $lt: oneDayAgo,
                } ,
                returnedDate:null,
                notified: false,
            });

            for(const element of borrowers) {
                if(element.user && element.user.email){
                    sendEmail({
                        email: element.user.email,
                        subject: "Book Return Reminder",
                        message: `Hello ${element.user.name},\n\n this is a reminder that the book you borrowed is due for return today. Please return the book to the library as soon as possible.\n\nTHANK YOU`,
                    });
                    element.notified = true;
                    await element.save();
                    console.log(`email sent to ${element.user.email}`)
                }
            }
       } catch (error) {

        console.error("some error occured while notifying the user", error);
        
       }
    })
}
