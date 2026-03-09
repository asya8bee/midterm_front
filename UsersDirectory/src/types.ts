export interface IUser {
  id: number
  firstName: string
  lastName: string
  age: number
  image: string
  email: string
  phone: string
  username: string
  birthDate: string
  university: string
  address: {
    city: string
    country: string
  }
}