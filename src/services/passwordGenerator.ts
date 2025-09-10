export default function generatePassWord() {
    let password: string = ''
    let characters: string = 'Aa@123456789abcdefghijklmnopqrstwyz!'
    let passwordLength = 8

    for (let i = 0; i < passwordLength; i++){
        password += characters.charAt(
            Math.floor(Math.random() * characters.length)
        )
    }

    return password
}