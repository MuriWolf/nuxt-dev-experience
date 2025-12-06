

/**
 * Função para adicionar um prefixo numa string
 * @example addPrefix("meuTexto", "value"); console.log("sad")
 * @param {string} text texto a ser adicionado o prefixo
 * @param {string} prefix o prefixo em si
 * @returns {string} o texto já com o prefixo
 */
function addPrefix(text, prefix) {
    return prefix + '-' + text
}

/**
 * Calculates the total price of an order
 * @param {Array} items - An array of order items
 * @example
 * const orderItems = [
 *   { name: 'Product 1', price: 10.99, quantity: 2 },
 *   { name: 'Product 2', price: 5.99, quantity: 3 }
 * ];
 * const totalPrice = calculateOrderTotal(orderItems);
 * console.log(`Total price: ${totalPrice}`); // Output: Total price: 39.95
*/
function calculateOrderTotal(items) {
    let total = 0;
    for (const item of items) {
        total += item.price * item.quantity;
    }
    return total;
}

/**
 * @deprecated Use the `calculateTotalWithDiscount` function instead.
 * @function
 */
function uselessFunc() {
    return null
}

/** 
 * ### Makes an API call to fetch information about a user.
 * Yes i am using fucking markdown in this 
 * @function
 * @param {string} userId - The ID of the user to fetch information for.
 * @param {import("~/types/shared").Options} [options={}] An optional object containing request options.
 * @param {import("~/types/shared").ApiResponse} anotherResponse
 * @returns {Promise} A promise that resolves with theion or rejects with an error.
 */
async function getUserInformation(userId, options = {}, anotherResponse) {
  

  try {
    let response = await fetch(`https://api.example.com/users/${userId}`, {
      headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
        'Accept-Language': language
      }
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    let data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export {
    addPrefix,
    calculateOrderTotal,
    uselessFunc,
    getUserInformation
}