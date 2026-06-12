import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/Users";
import bcrypt from "bcryptjs";

import { SendVerificationEmail } from "@/helper/sendVerificationEmail";
import { error } from "console";
import { success } from "zod";

export async function POST(request: Request) {
  await dbConnect;

  try {
    const { username, email, password } = await request.json();

    const existingUserIsVerifiedByUsername = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingUserIsVerifiedByUsername) {
      return Response.json(
        {
          success: false,
          message: "username is already taken",
        },
        {
          status: 400,
        },
      );
    }
    const findUserByEmail = await UserModel.findOne({ email });
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    if (findUserByEmail) {
      if (findUserByEmail.isVerified) {
        return Response.json(
          {
            success: false,
            message: "user already exist",
          },
          { status: 400 },
        );
      } else {
        const hashedPassword = await bcrypt.hash(password, 10);
        findUserByEmail.password = hashedPassword;
        findUserByEmail.verifyCode = verifyCode;
        findUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000);
        await findUserByEmail.save();
      }
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1);

      const newUser = new UserModel({
        username,
        email,
        password: hashedPassword,
        verifyCode,
        verifyCodeExpiry: expiryDate,
        isVerified: false,
        isAcceptingMesasage: true,
        messages: [],
      });

      await newUser.save();
    }

    // send verification email
    const emailResponse = await SendVerificationEmail(
      email,
      username,
      verifyCode,
    );
    if (!emailResponse.success) {
      return Response.json(
        {
          success: false,
          message: emailResponse.message,
        },
        { status: 500 },
      );
    }

    return Response.json(
      {
        success: true,
        message: "user registered sccessfully. Please verify your email",
      },
      { status: 201 },
    );
  } catch {
    error("Error registering User", error);
    return Response.json(
      {
        success: false,
        message: "Error Registering User",
      },
      {
        status: 500,
      },
    );
  }
}
