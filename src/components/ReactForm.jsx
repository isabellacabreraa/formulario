import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  FiUser,
  FiMail,
  FiPhone,
  FiGlobe,
  FiFileText,
  FiUploadCloud,
  FiList,
  FiMessageSquare,
  FiCheckCircle,
  FiAlertCircle,
  FiRotateCcw,
  FiSend,
  FiBookOpen,
  FiUsers,
} from 'react-icons/fi'
import { formSchema } from '../schemas/formSchema'

export const ReactForm = () => {
  const [submittedData, setSubmittedData] = useState(null)
  const [isSubmittingSuccess, setIsSubmittingSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(formSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      contact: '',
      gender: '',
      subjects: [],
      url: '',
      choice: '',
      about: '',
    },
  })

  const onSubmit = async (data) => {
    const formattedData = {
      ...data,
      resume: data.resume?.[0]?.name || 'Nenhum arquivo enviado',
    }

    await new Promise((resolve) => setTimeout(resolve, 800))
    setSubmittedData(formattedData)
    setIsSubmittingSuccess(true)
  }

  const handleReset = () => {
    reset()
    setSubmittedData(null)
    setIsSubmittingSuccess(false)
  }

  return (
    <div className="w-full max-w-[1180px] mx-auto px-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200/90 p-8 sm:p-10">
        {/* Título do Formulário (+15%) */}
        <div className="flex items-center justify-center gap-3 mb-7">
          <FiFileText className="text-emerald-600 text-3xl sm:text-4xl" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-600 tracking-tight">
            Formulário em React
          </h1>
        </div>

        {isSubmittingSuccess && submittedData ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200 shadow-sm">
              <FiCheckCircle size={44} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Formulário Enviado com Sucesso!</h2>
            <p className="text-sm sm:text-base text-gray-500">
              Todos os campos foram validados pelo <strong className="text-emerald-600 font-mono">Zod</strong> em tempo de execução.
            </p>

            <div className="bg-gray-50 rounded-2xl p-6 text-left border border-gray-200 text-sm font-mono text-gray-800 max-h-64 overflow-y-auto">
              <pre>{JSON.stringify(submittedData, null, 2)}</pre>
            </div>

            <button
              onClick={handleReset}
              type="button"
              className="px-10 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition cursor-pointer inline-flex items-center justify-center gap-2 text-base shadow-md"
            >
              <FiRotateCcw size={20} /> Preencher Novamente
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="text-sm sm:text-base text-gray-700 space-y-6">
            {/* Grid de 2 Colunas (+15% espaçamento e campos) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
              {/* === COLUNA 1 === */}
              <div className="space-y-4">
                {/* Primeiro Nome e Sobrenome */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                      <FiUser className="text-emerald-600" size={16} />
                      <span>Primeiro Nome<span className="text-red-500">*</span></span>
                    </label>
                    <div className="relative">
                      <input
                        {...register('firstName')}
                        type="text"
                        placeholder="Nome"
                        className={`w-full px-4 py-3 bg-white border rounded-xl text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                          errors.firstName
                            ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                            : 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                        }`}
                      />
                    </div>
                    {errors.firstName && (
                      <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                        <FiAlertCircle size={14} className="shrink-0" />
                        <span>{errors.firstName.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                      <FiUser className="text-emerald-600" size={16} />
                      <span>Sobrenome<span className="text-red-500">*</span></span>
                    </label>
                    <div className="relative">
                      <input
                        {...register('lastName')}
                        type="text"
                        placeholder="Sobrenome"
                        className={`w-full px-4 py-3 bg-white border rounded-xl text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                          errors.lastName
                            ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                            : 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                        }`}
                      />
                    </div>
                    {errors.lastName && (
                      <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                        <FiAlertCircle size={14} className="shrink-0" />
                        <span>{errors.lastName.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* E-mail */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                    <FiMail className="text-emerald-600" size={16} />
                    <span>Digite seu E-mail<span className="text-red-500">*</span></span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <FiMail size={18} />
                    </div>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="exemplo@email.com"
                      className={`w-full pl-11 pr-4 py-3 bg-white border rounded-xl text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                        errors.email
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                          : 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                      <FiAlertCircle size={14} className="shrink-0" />
                      <span>{errors.email.message}</span>
                    </p>
                  )}
                </div>

                {/* Contato / Celular */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                    <FiPhone className="text-emerald-600" size={16} />
                    <span>Contato / Celular<span className="text-red-500">*</span></span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <FiPhone size={18} />
                    </div>
                    <input
                      {...register('contact')}
                      type="tel"
                      placeholder="(11) 98765-4321"
                      className={`w-full pl-11 pr-4 py-3 bg-white border rounded-xl text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                        errors.contact
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                          : 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                      }`}
                    />
                  </div>
                  {errors.contact && (
                    <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                      <FiAlertCircle size={14} className="shrink-0" />
                      <span>{errors.contact.message}</span>
                    </p>
                  )}
                </div>

                {/* Gênero */}
                <div className="space-y-2">
                  <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                    <FiUsers className="text-emerald-600" size={16} />
                    <span>Gênero<span className="text-red-500">*</span></span>
                  </label>
                  <div className="flex items-center gap-7 py-1">
                    <label className="inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base hover:text-emerald-700">
                      <input
                        {...register('gender')}
                        type="radio"
                        value="male"
                        className="w-4 h-4 sm:w-5 sm:h-5 accent-emerald-600 cursor-pointer"
                      />
                      <span>Masculino</span>
                    </label>

                    <label className="inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base hover:text-emerald-700">
                      <input
                        {...register('gender')}
                        type="radio"
                        value="female"
                        className="w-4 h-4 sm:w-5 sm:h-5 accent-emerald-600 cursor-pointer"
                      />
                      <span>Feminino</span>
                    </label>

                    <label className="inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base hover:text-emerald-700">
                      <input
                        {...register('gender')}
                        type="radio"
                        value="other"
                        className="w-4 h-4 sm:w-5 sm:h-5 accent-emerald-600 cursor-pointer"
                      />
                      <span>Outro</span>
                    </label>
                  </div>
                  {errors.gender && (
                    <p className="flex items-center gap-1 text-xs text-red-500">
                      <FiAlertCircle size={14} className="shrink-0" />
                      <span>{errors.gender.message}</span>
                    </p>
                  )}
                </div>

                {/* Matérias Favoritas */}
                <div className="space-y-2">
                  <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                    <FiBookOpen className="text-emerald-600" size={16} />
                    <span>Suas Matérias Favoritas</span>
                  </label>
                  <div className="flex items-center gap-7 py-1">
                    <label className="inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base hover:text-emerald-700">
                      <input
                        {...register('subjects')}
                        type="checkbox"
                        value="Inglês"
                        className="w-4 h-4 sm:w-5 sm:h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                      <span>Inglês</span>
                    </label>

                    <label className="inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base hover:text-emerald-700">
                      <input
                        {...register('subjects')}
                        type="checkbox"
                        value="Matemática"
                        className="w-4 h-4 sm:w-5 sm:h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                      <span>Matemática</span>
                    </label>

                    <label className="inline-flex items-center gap-2 cursor-pointer text-sm sm:text-base hover:text-emerald-700">
                      <input
                        {...register('subjects')}
                        type="checkbox"
                        value="Física"
                        className="w-4 h-4 sm:w-5 sm:h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                      <span>Física</span>
                    </label>
                  </div>
                  {errors.subjects && (
                    <p className="flex items-center gap-1 text-xs text-red-500">
                      <FiAlertCircle size={14} className="shrink-0" />
                      <span>{errors.subjects.message}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* === COLUNA 2 === */}
              <div className="space-y-4">
                {/* Enviar Currículo */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                    <FiUploadCloud className="text-emerald-600" size={16} />
                    <span>Enviar Currículo (PDF/DOC)<span className="text-red-500">*</span></span>
                  </label>
                  <input
                    {...register('resume')}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-xs sm:text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border file:border-gray-300 file:text-xs sm:file:text-sm file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer ${
                      errors.resume ? 'border-red-500' : 'border-gray-300 focus:border-emerald-500'
                    }`}
                  />
                  {errors.resume && (
                    <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                      <FiAlertCircle size={14} className="shrink-0" />
                      <span>{errors.resume.message}</span>
                    </p>
                  )}
                </div>

                {/* Digite uma URL */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                    <FiGlobe className="text-emerald-600" size={16} />
                    <span>Digite uma URL / Link<span className="text-red-500">*</span></span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <FiGlobe size={18} />
                    </div>
                    <input
                      {...register('url')}
                      type="url"
                      placeholder="https://github.com/seu-usuario"
                      className={`w-full pl-11 pr-4 py-3 bg-white border rounded-xl text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                        errors.url
                          ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                          : 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'
                      }`}
                    />
                  </div>
                  {errors.url && (
                    <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                      <FiAlertCircle size={14} className="shrink-0" />
                      <span>{errors.url.message}</span>
                    </p>
                  )}
                </div>

                {/* Selecione sua Escolha */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                    <FiList className="text-emerald-600" size={16} />
                    <span>Selecione uma opção</span>
                  </label>
                  <select
                    {...register('choice')}
                    className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-sm sm:text-base text-gray-800 focus:bg-white focus:outline-none transition cursor-pointer ${
                      errors.choice ? 'border-red-500' : 'border-gray-300 focus:border-emerald-500'
                    }`}
                  >
                    <option value="">Selecione sua resposta</option>
                    <option value="opt1">Opção 1 - Frontend</option>
                    <option value="opt2">Opção 2 - Backend</option>
                    <option value="opt3">Opção 3 - Fullstack</option>
                  </select>
                  {errors.choice && (
                    <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                      <FiAlertCircle size={14} className="shrink-0" />
                      <span>{errors.choice.message}</span>
                    </p>
                  )}
                </div>

                {/* Sobre Você */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-semibold text-gray-800 text-xs sm:text-sm">
                    <FiMessageSquare className="text-emerald-600" size={16} />
                    <span>Sobre Você</span>
                  </label>
                  <textarea
                    {...register('about')}
                    rows={3}
                    placeholder="Conte-nos um pouco sobre você..."
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none transition resize-none ${
                      errors.about ? 'border-red-500' : 'border-gray-300 focus:border-emerald-500'
                    }`}
                  />
                  {errors.about && (
                    <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
                      <FiAlertCircle size={14} className="shrink-0" />
                      <span>{errors.about.message}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Rodapé: Botões Submit OR Reset */}
            <div className="pt-5 border-t border-gray-100 flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-8 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl text-sm sm:text-base transition cursor-pointer flex items-center justify-center gap-2"
              >
                <FiRotateCcw size={18} /> Limpar
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-10 py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-semibold rounded-xl text-sm sm:text-base transition cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 shadow-md"
              >
                {isSubmitting ? (
                  'Enviando...'
                ) : (
                  <>
                    <FiSend size={18} /> Enviar Formulário
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
