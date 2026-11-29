using Ecom.Core.Entities;
using Ecom.Core.interfaces;
using Microsoft.Extensions.Caching.Memory;
using System.Text.Json;

namespace Ecom.infrastructure.Repositries
{
    // Version simplifiée pour le projet étudiant : le panier est gardé en mémoire
    // (IMemoryCache) au lieu de Redis -> aucune installation supplémentaire.
    // Le panier est perdu si on redémarre l'API, ce qui est acceptable en développement.
    public class CustomerBasketRepositry : ICustomerBasketRepositry
    {
        private readonly IMemoryCache _cache;
        public CustomerBasketRepositry(IMemoryCache cache)
        {
            _cache = cache;
        }

        private static string Key(string id) => $"basket:{id}";

        public Task<bool> DeleteBasketAsync(string id)
        {
            _cache.Remove(Key(id));
            return Task.FromResult(true);
        }

        public Task<CustomerBasket> GetBasketAsync(string id)
        {
            if (!string.IsNullOrEmpty(id) && _cache.TryGetValue(Key(id), out string json) && !string.IsNullOrEmpty(json))
            {
                return Task.FromResult(JsonSerializer.Deserialize<CustomerBasket>(json));
            }
            return Task.FromResult<CustomerBasket>(null);
        }

        public async Task<CustomerBasket> UpdateBasketAsync(CustomerBasket basket)
        {
            _cache.Set(Key(basket.Id), JsonSerializer.Serialize(basket), TimeSpan.FromDays(3));
            return await GetBasketAsync(basket.Id);
        }
    }
}
