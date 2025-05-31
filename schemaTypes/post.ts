import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Публикации',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Назва публікації',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Головне фото (десктоп)',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mainImageMobile',
      title: 'Головне фото (мобільний)',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: (doc) => doc.title?.ru,
        maxLength: 96,
      },
    }),
    defineField({
      name: 'description',
      title: 'Опис',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Контент',
      type: 'localizedBlockContent',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Галерея',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title.uk',
      media: 'mainImage',
    },
  },
})
