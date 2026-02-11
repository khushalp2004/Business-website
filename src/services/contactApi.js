export async function submitContactForm(payload) {
  await new Promise((resolve) => {
    setTimeout(resolve, 1200)
  })

  return {
    ok: true,
    data: payload
  }
}
