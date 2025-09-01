import {
  Button,
  Form,
  FormControl,
  FormGroup,
  FormLabel,
} from "react-bootstrap"
import { Layout } from "./common/Layout"
import UserSidebar from "./common/UserSidebar"
import { useForm } from "react-hook-form"
import { adminToken, apiUrl, userToken } from "./common/http"
import { toast } from "react-toastify"
import { useState } from "react"
import Sidebar from "./common/Sidebar"

function ChangePassword() {
  const [fetchingApi, setFetchingApi] = useState(false)
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm()

  const submitChangePassword = async (data) => {
    setFetchingApi(true)
    const token = userToken() || adminToken()
    const res = await fetch(`${apiUrl}/user/change-password`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization : `Bearer ${token}`
      },
      body: JSON.stringify(data),
    })

    const result = await res.json()

    if (res.status == 200) {
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }

    setFetchingApi(false)
    reset()
  }

  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">My Orders</h4>
          </div>
          <div className="col-md-3">
            {userToken() && <UserSidebar />}
            {adminToken() && <Sidebar />}
          </div>
          <div className="col-md-9">
            <div className="card shadow">
              <div className="card-body p-4">
                <Form action={""} onSubmit={handleSubmit(submitChangePassword)}>
                  <FormGroup>
                    <FormLabel>Old Password</FormLabel>
                    <FormControl
                      {...register("old_password", {
                        required: "The Old Password field is required",
                      })}
                      className={`${errors.old_password && "is-invalid"}`}
                      type="password"
                    />
                    {errors.old_password && (
                      <p className="invalid-feedback">
                        {errors?.old_password?.message}
                      </p>
                    )}

                    <FormLabel className="mt-3">New Password</FormLabel>
                    <FormControl
                      {...register("new_password", {
                        required: "The New Password field is required",
                        validate: (val) => {
                          return (
                            val == watch("repeat_password") ||
                            "Passwords doesnt'match"
                          )
                        },
                      })}
                      className={`${errors.new_password && "is-invalid"}`}
                      type="password"
                    />
                    {errors.new_password && (
                      <p className="invalid-feedback">
                        {errors.new_password.message}
                      </p>
                    )}

                    <FormLabel className="mt-3">Repeat New Password</FormLabel>
                    <FormControl
                      {...register("repeat_password", {
                        required: "The New Password field is required",
                        validate: (val) => {
                          return (
                            val == watch("new_password") ||
                            "Passwords doesnt'match"
                          )
                        },
                      })}
                      className={`${errors.repeat_password && "is-invalid"}`}
                      type="password"
                    />
                    {errors.repeat_password && (
                      <p className="invalid-feedback">
                        {errors.repeat_password.message}
                      </p>
                    )}
                  </FormGroup>
                  <FormGroup className="pt-3 d-flex justify-content-end">
                    <Button variant="primary" type="submit" disabled={fetchingApi}>
                      {fetchingApi ? "Saving" : "Save"}
                    </Button>
                  </FormGroup>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default ChangePassword
