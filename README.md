# Geriye uyumlu API yanıtı

Eski istemci status alanında metin bekler. V1 bu alanı korur ve ayrıntıyı statusDetail olarak ekler. V2 aynı bilgiyi nesne biçiminde sunar. Test eski istemciyi ve iki API sözleşmesini HTTP üzerinden doğrular.

## Çalıştırma

Node.js 24 veya üstü yeterli. Harici paket kurulumu gerekmez.

```bash
npm test
npm start
curl http://localhost:3000/v1/orders/42
curl http://localhost:3000/v2/orders/42
```

Otomatik doğrulama için `npm test` çalıştır.
