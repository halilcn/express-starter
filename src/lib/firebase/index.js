import { initializeApp } from '@firebase/app'
import { deleteObject, getDownloadURL, getStorage, ref, uploadBytes } from '@firebase/storage'
import { v4 as uuidv4 } from 'uuid'

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  measurementId: process.env.FIREBASE_MEASUREMENT_ID,
}

const firebaseApp = initializeApp(firebaseConfig)
const storage = getStorage(firebaseApp)

const getFullFileUrl = payload => {
  const { fileName, extension, folderName } = payload

  const baseFolderName = process.env.FIREBASE_BASE_FOLDER || 'uploads'
  const fullFileName = `${fileName}.${extension}`

  if (!!folderName) {
    return `${baseFolderName}/${folderName}/${fullFileName}`
  }

  return `${baseFolderName}/${fullFileName}`
}
export const uploadFile = async payload => {
  const { fileName = uuidv4(), file, folderName } = payload

  const splittedMimetype = file.mimetype.split('/')
  const extension = splittedMimetype[splittedMimetype.length - 1]

  const imageRef = ref(storage, getFullFileUrl({ fileName, extension, folderName }))
  const uploadedFile = await uploadBytes(imageRef, file.buffer)
  const filePublicUrl = await getDownloadURL(uploadedFile.ref)

  return filePublicUrl
}

export const deleteFile = async filePath => {
  const deleteRef = ref(storage, filePath)
  await deleteObject(deleteRef)
}
