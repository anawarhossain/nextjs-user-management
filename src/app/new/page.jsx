'use client'
// import { FloppyDisk } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import { redirect } from "next/dist/server/api-utils";
import { useRouter } from "next/navigation";

const NewUserPage = () => {

    const router = useRouter();


    const formHandle = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target)
        const newUsers = Object.fromEntries(formData.entries())
        console.log('New users data', newUsers)

        const req = await fetch("http://localhost:8000/users", {
            method: 'POST',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(newUsers)
        });

        const res = await req.json();
        console.log('create user', res)
        if (res.success) {
          alert("User create successfully");
          router.push('/')
        }

    }

    return (
      <div className="flex justify-center items-center h-screen">
        <Form className="w-full max-w-96 border p-5 shadow-2xl" onSubmit={formHandle}>
          <Fieldset>
            <Fieldset.Legend>Add a user</Fieldset.Legend>
            <Description>Add a new user in your server</Description>
            <FieldGroup>
              <TextField
                isRequired
                name="name"
                validate={(value) => {
                  if (value.length < 3) {
                    return "Name must be at least 3 characters";
                  }
                  return null;
                }}
              >
                <Label>Name</Label>
                <Input placeholder="John Doe" />
                <FieldError />
              </TextField>
              <TextField isRequired name="email" type="email">
                <Label>Email</Label>
                <Input placeholder="john@example.com" />
                <FieldError />
              </TextField>
            </FieldGroup>
            <Fieldset.Actions>
              <Button type="submit">
                {/* <FloppyDisk /> */}
                Create user
              </Button>
              <Button type="reset" variant="secondary">
                Cancel
              </Button>
            </Fieldset.Actions>
          </Fieldset>
        </Form>
      </div>
    );
};

export default NewUserPage;
