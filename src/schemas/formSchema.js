import { z } from 'zod'

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB
const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

export const formSchema = z.object({
  // 1. Texto simples
  firstName: z
    .string()
    .nonempty('O primeiro nome é obrigatório')
    .min(2, 'O nome deve ter pelo menos 2 caracteres')
    .max(50, 'Máximo de 50 caracteres')
    .regex(/^[A-Za-zA-ÖØ-öø-ÿ\s]+$/, 'O nome deve conter apenas letras'),

  lastName: z
    .string()
    .nonempty('O sobrenome é obrigatório')
    .min(2, 'O sobrenome deve ter pelo menos 2 caracteres')
    .max(50, 'Máximo de 50 caracteres')
    .regex(/^[A-Za-zA-ÖØ-öø-ÿ\s]+$/, 'O nome deve conter apenas letras'),

  // 2. Validação de E-mail
  email: z
    .string()
    .nonempty('O e-mail é obrigatório')
    .email('Informe um endereço de e-mail válido')
    .toLowerCase(),

    // 3. Validação de Telefone / Celular
  contact: z
    .string()
    .nonempty('O número de contato é obrigatório')
    .regex(/^\(\d{2}\)?\s?\d{4,5}-\d{4}$/, 'Formato inválido. Ex: (11) 98765-4321'),

  // 4. Radio button (Enum)
  gender: z.enum(['male', 'female', 'other'], {
    error: 'Por favor, selecione um gênero',
  }),

  // 5. Múltiplos Checkboxes (Array de strings)
  subjects: z
    .array(z.string())
    .min(1, 'Selecione pelo menos uma matéria favorita'),

  // 6. Upload de Arquivo
  resume: z
    .any()
    .refine((files) => files && files.length > 0, 'O currículo é obrigatório')
    .refine(
      (files) => files?.[0]?.size <= MAX_FILE_SIZE,
      'O tamanho máximo do arquivo é 2MB'
    )
    .refine(
      (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
      'Apenas formatos .pdf, .doc e .docx são aceitos'
    ),

  // 7. Validação de URL
  url: z
    .string()
    .nonempty('A URL é obrigatória')
    .url('Informe uma URL válida (Ex: https://github.com)'),

  // 8. Select dropdown
  choice: z
    .string()
    .nonempty('Por favor, selecione uma opção')
    .refine((val) => val !== '', 'Por favor, selecione uma opção'),

    // 9. Textarea (Texto longo)
  about: z
    .string()
    .nonempty('Conte-nos um pouco sobre você')
    .min(10, 'O texto deve ter no mínimo 10 caracteres')
    .max(500, 'Máximo de 500 caracteres'),
})